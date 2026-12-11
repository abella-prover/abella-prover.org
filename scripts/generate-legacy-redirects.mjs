#!/usr/bin/env node
// Regenerate the legacy section of src/_redirects: every URL served
// by the `old` branch with no counterpart in the built site gets a
// 302 redirect to old.abella-prover.org. (302, not 301, so a legacy
// URL can later move to this site without clients having cached
// the redirect permanently.)
//
// The old-site inventory is the `old` branch's tracked files minus
// the exclusions in that branch's Makefile `site` target, i.e. the
// files its Cloudflare deployment actually stages. The main-site
// inventory is the built _site directory. URLs are compared as
// request paths, expanded for Cloudflare's auto-trailing-slash
// HTML handling (see urlsFor), because _redirects rules apply
// before static assets and would otherwise shadow a live page.
//
// Redirection is by directory where possible: a top-level
// directory that exists only on the old branch gets one splat rule
// preserving the rest of the path (/fc/* -> /fc/:splat on the old
// host), plus exact rules for the directory URL itself when it has
// an index page. Root-level files and directories shared with this
// site (css/, images/) stay individual: a splat there would
// shadow pages this site serves under the same prefix.
//
// The directory splats are dynamic rules, so they are emitted
// after every static rule: Cloudflare counts every rule after the
// first splat or placeholder against the 100-rule dynamic limit
// and skips the rest of the file, so splats must stay last (the
// hand-written docs/web splats after this section included).

import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const siteDir = path.join(root, "_site");
const redirectsPath = path.join(root, "src", "_redirects");
const oldBranch = "old";
const oldOrigin = "https://old.abella-prover.org";
const sentinel = "# --- generated legacy redirects below; do not edit ---";
const endSentinel =
  "# --- generated legacy redirects above; hand-written rules below ---";
// Mirrors the rsync exclusions in the old branch's Makefile.
const excludedNames = new Set([
  "Makefile",
  "README.md",
  "wrangler.toml",
  ".htaccess",
  ".gitignore",
  ".gitattributes",
]);
const excludedDirs = new Set([
  ".git",
  ".github",
  ".wrangler",
  ".scratch",
  ".opencode",
  "build",
]);

// Request paths Cloudflare resolves for a deployed file under
// html_handling = "auto-trailing-slash", plus its canonical URL:
//   foo.html       canonical /foo
//     also /foo.html, /foo/, /foo/index, /foo/index.html
//   foo/index.html canonical /foo/
//     also /foo, /foo.html, /foo/index, /foo/index.html
//   other files    canonical is the path itself, no aliases
function urlsFor(rel) {
  if (!rel.endsWith(".html")) {
    const canonical = "/" + rel;
    return { canonical, urls: [canonical] };
  }
  const stem = rel.slice(0, -".html".length);
  if (stem === "index" || stem.endsWith("/index")) {
    const folder = stem.slice(0, -"index".length); // "" or "foo/"
    const canonical = "/" + folder;
    const urls = folder
      ? [
          canonical,
          "/" + folder.slice(0, -1),
          "/" + folder.slice(0, -1) + ".html",
          canonical + "index",
          canonical + "index.html",
        ]
      : ["/", "/index", "/index.html"];
    return { canonical, urls };
  }
  const canonical = "/" + stem;
  return {
    canonical,
    urls: [
      canonical,
      "/" + rel,
      canonical + "/",
      canonical + "/index",
      canonical + "/index.html",
    ],
  };
}

function oldStagedFiles() {
  const listing = execFileSync(
    "git",
    ["ls-tree", "-r", "--name-only", oldBranch],
    { cwd: root, encoding: "utf8" },
  );
  return listing
    .split("\n")
    .filter(Boolean)
    .filter((file) => {
      const parts = file.split("/");
      if (parts.slice(0, -1).some((dir) => excludedDirs.has(dir))) {
        return false;
      }
      if (excludedNames.has(parts[parts.length - 1])) return false;
      return !/\.(thc|out)$/.test(file);
    });
}

function siteFiles(dir, prefix = "") {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      files.push(...siteFiles(path.join(dir, entry.name), rel));
    } else if (entry.isFile()) files.push(rel);
  }
  return files;
}

if (!process.argv.includes("--no-build")) {
  execFileSync("npm", ["run", "build"], { cwd: root, stdio: "inherit" });
}

const current = readFileSync(redirectsPath, "utf8");
const currentLines = current.split("\n");
const sentinelIndex = currentLines.findIndex(
  (line) => line.trim() === sentinel,
);
if (sentinelIndex === -1) {
  throw new Error(`no "${sentinel}" line in ${redirectsPath}`);
}
const prefix = currentLines.slice(0, sentinelIndex + 1).join("\n") + "\n";
const endSentinelIndex = currentLines.findIndex(
  (line, i) => i > sentinelIndex && line.trim() === endSentinel,
);
if (endSentinelIndex === -1) {
  throw new Error(`no "${endSentinel}" line in ${redirectsPath}`);
}
const suffix = currentLines.slice(endSentinelIndex).join("\n");

// Paths this site already answers for: built assets (with their
// HTML aliases) plus the hand-written redirect sources outside
// the generated section, including splat prefixes such as /docs/.
const claimed = new Set();
for (const file of siteFiles(siteDir)) {
  if (file === "_redirects") continue; // parsed, not served
  for (const url of urlsFor(file).urls) claimed.add(url);
}
const splatPrefixes = [];
let handStatic = 0;
for (const line of (prefix + suffix).split("\n")) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#")) continue;
  const source = trimmed.split(/\s+/)[0];
  if (source.endsWith("/*")) splatPrefixes.push(source.slice(0, -1));
  else {
    claimed.add(source);
    handStatic += 1;
  }
}
const isClaimed = (url) =>
  claimed.has(url) || splatPrefixes.some((p) => url.startsWith(p));

const staged = oldStagedFiles();

// Top-level directories this site serves nothing under (neither
// the bare directory, its .html spelling, nor anything beneath
// it) can redirect by splat. Shared prefixes such as css/ and
// images/ cannot: a splat would shadow this site's own files.
const topDirs = [
  ...new Set(
    staged.filter((f) => f.includes("/")).map((f) => f.split("/")[0]),
  ),
];
const eligibleDirs = new Set(
  topDirs.filter((dir) => {
    const bare = "/" + dir;
    return (
      !claimed.has(bare) &&
      !claimed.has(bare + ".html") &&
      ![...claimed].some((url) => url.startsWith(bare + "/")) &&
      !splatPrefixes.some(
        (p) => (bare + "/").startsWith(p) || p.startsWith(bare + "/"),
      )
    );
  }),
);

const staticRules = [];
const dynamicRules = [];
const seen = new Set();
function addStatic(source, destination) {
  if (isClaimed(source)) return false;
  if (/[\s:*#?]/.test(source)) {
    throw new Error(`path is not expressible in _redirects: ${source}`);
  }
  if (seen.has(source)) throw new Error(`duplicate redirect source: ${source}`);
  seen.add(source);
  staticRules.push(`${source} ${destination} 302`);
  return true;
}

let superseded = 0;
const indexDirsDone = new Set();
for (const file of staged) {
  const top = file.includes("/") ? file.split("/")[0] : null;
  if (top && eligibleDirs.has(top)) {
    // Covered by the directory splat below; an index directory
    // also needs exact rules for its own URL spellings.
    if (file === `${top}/index.html` && !indexDirsDone.has(top)) {
      indexDirsDone.add(top);
      for (const source of [`/${top}`, `/${top}/`, `/${top}.html`]) {
        addStatic(source, `${oldOrigin}/${top}/`);
      }
    }
    continue;
  }
  const { canonical, urls } = urlsFor(file);
  let emitted = false;
  for (const url of urls) {
    if (addStatic(url, `${oldOrigin}${canonical}`)) emitted = true;
  }
  if (!emitted) superseded += 1;
}

for (const dir of [...eligibleDirs].sort()) {
  const source = `/${dir}/*`;
  if (seen.has(source)) throw new Error(`duplicate redirect source: ${source}`);
  seen.add(source);
  dynamicRules.push(`${source} ${oldOrigin}/${dir}/:splat 302`);
}

if (staticRules.length + handStatic > 2000) {
  throw new Error("static redirects exceed the _redirects limit");
}
if (dynamicRules.length + splatPrefixes.length > 100) {
  throw new Error("dynamic redirects exceed the _redirects limit");
}

const generated = [...staticRules];
if (dynamicRules.length > 0) {
  generated.push(
    "# Directory splats: preserve the rest of the path on the old",
    "# host. They must follow every static redirect above (see",
    "# the note at the end of the file).",
    ...dynamicRules,
  );
}

const suffixText = suffix.endsWith("\n") ? suffix : suffix + "\n";
writeFileSync(
  redirectsPath,
  prefix + generated.join("\n") + "\n\n" + suffixText,
);
console.log(
  `${staticRules.length} static and ${dynamicRules.length} ` +
    `directory-splat legacy redirects covering ${staged.length} ` +
    `old files (${superseded} superseded by this site)`,
);
