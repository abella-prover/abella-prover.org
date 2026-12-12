# abella-prover.org

Source for the Abella interactive theorem prover website at <https://abella-prover.org>, built with [Eleventy](https://www.11ty.dev/) and Markdown and deployed to Cloudflare Workers as static assets.

## Related sites

- **Documentation & reference manual**: <https://docs.abella-prover.org> (maintained in a separate repository)
- **Abella Web**: <https://web.abella-prover.org> (run Abella directly in the browser)
- **Archived site**: <https://old.abella-prover.org> (deployed from the `old` branch)

## Local development

```bash
npm install
npm run dev      # local Eleventy dev server with live reload
npm run build    # build static site into _site/
```

## Legacy redirects

URLs that the `old` branch serves but this site does not are
redirected (302, not 301, so any of them can later move back to
this site without clients having cached a permanent redirect) to
the same path on <https://old.abella-prover.org>. A top-level
directory that exists only on the old branch redirects by prefix
splat preserving the rest of the path — e.g. `/fc/*` to
`https://old.abella-prover.org/fc/:splat`, plus exact rules for
`/fc`, `/fc/` and `/fc.html` when the directory has an index
page. Root-level files, and files under `css/` and `images/`
(prefixes this site also serves, where a splat would shadow this
site's own assets), are listed individually, covering every
spelling Cloudflare's `auto-trailing-slash` handling resolves
for HTML files. Paths this site serves are excluded, so the new
site supersedes the archive wherever the two overlap. Excluding
them is load-bearing, because Cloudflare applies `_redirects`
before static assets — a stale line would shadow a live page.
All static rules (hand-written and generated) come first, then
the splat rules (generated directory splats, then the
hand-written docs/web splats at the very end): rules after the
first splat count against Cloudflare's 100-rule dynamic limit
and the rest of the file is skipped, so splats must stay last.

Regenerate the list after adding pages here or files on `old`
(do not edit the generated section by hand):

```bash
npm run redirects:legacy
```

[`scripts/generate-legacy-redirects.mjs`](scripts/generate-legacy-redirects.mjs)
builds the site, inventories `_site/` against the files the
`old` deployment stages (its `Makefile` exclusions applied), and
rewrites the section between the sentinel comments in
`src/_redirects`, preserving the hand-written rules around it.

To preview or deploy with cf (requires an authenticated `cf auth login` for real deploys; `--dry-run` needs no credentials):

```bash
npm run preview
npm run deploy:dry-run
npm run deploy
```

Worker settings (name, custom domain, asset routing) live in [`cloudflare.config.ts`](cloudflare.config.ts). The built directory `_site/` is passed to `cf deploy` as a positional argument; `cf` does not read an assets directory from the config file.

## Deployment

Pushes to `main` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds `_site/` with Eleventy, validates with `cf deploy ./_site --dry-run`, and deploys the `abella-prover` Worker to `abella-prover.org` with `cf deploy ./_site`. Pull requests run the build and dry-run validation only.

Required GitHub repository secrets:

- `CLOUDFLARE_API_TOKEN` (with Workers Scripts/Assets edit permission for `abella-prover`, plus Workers Editor and Workers Routes Write on the `abella-prover.org` zone)
- `CLOUDFLARE_ACCOUNT_ID`
