# old.abella-prover.org: deployment summary

This branch (`old`) is the production source for the archival
Abella site at <https://old.abella-prover.org>. It deploys to
the `abella-old` Cloudflare Worker as static assets only; there
is no Worker script. The index page carries a banner directing
readers to the apex site, which will replace this archive.

## Branches

- `old`: this branch. Pushes deploy to `old.abella-prover.org`.
- `master`: retired. Its tip is an ancestor of `old`, so its
  history remains reachable here.
- `main`: the replacement site deployed to the apex `abella-prover.org`.
  It carries its own `cloudflare.config.ts` and workflow.

## Deploying

Locally (requires `rsync`, Node, and an authenticated
`cf auth login` for real deploys; `--dry-run` needs no
credentials):

    make publish          # stage into build/, then cf deploy ./build
    make publish-dry-run  # stage, then cf deploy ./build --dry-run
    make serve            # stage, then serve build/ on port 8787
    make clean            # remove build/ and .cloudflare/

`make serve` uses a plain static file server, so it does
not emulate Cloudflare's `auto-trailing-slash` or
`404-page` handling; use `make publish-dry-run` to
validate routing against the committed
`cloudflare.config.ts`.

In CI, pushes and pull requests run the same staging plus a
`cf deploy ./build --dry-run` validation; only pushes to
`old` deploy (see below).

## How staging works

`make site` runs `rsync -a --delete` from the working tree
into `build/`, so uncommitted edits are published as-is.
Excluded from staging: `.git/`, `.github/`, `.cloudflare/`,
`node_modules/`, `.scratch/`, `.opencode/`, `build/` itself,
`Makefile`, `cloudflare.config.ts`, `package.json`,
`package-lock.json`, `README.md`, `.htaccess` files
(Apache-only), `.gitignore`, `.gitattributes`, and
`*.thc`/`*.out` build artifacts. The result is 223 files
(37 MB); `cf deploy ./build` takes the staged directory as
a positional argument (the config file holds Worker
settings, not the asset path).

## Configuration notes (`cloudflare.config.ts`)

- `workersDev: false` and `previewUrls: false`: no
  `workers.dev` hostname serves this site, including
  per-version URLs. The only route is the custom domain.
- `domains: ["old.abella-prover.org"]`: the custom domain;
  cf creates and maintains the DNS record.
- `assets.htmlHandling: "auto-trailing-slash"`: legacy
  `.html`
  URLs redirect to their extensionless form and directory
  URLs serve `index.html`. The alternatives were tested
  and rejected: `none` 404s `/` and directory indexes,
  and `force-trailing-slash` (used by the docs site)
  breaks this site's relative links.
- `assets.notFoundHandling: "404-page"`: misses serve the
  repo-root `404.html` with a 404 status.

## Continuous deployment

`.github/workflows/deploy.yml` triggers on pushes to
`old`, pull requests, and manually. It installs
dependencies with `npm ci`, runs `make site`, validates
with `cf deploy ./build --dry-run`, and deploys with
`cf deploy ./build` only on pushes to `old`, under
concurrency group `deploy-old` with cancellation
disabled. The workflow reads the committed
`cloudflare.config.ts`, so deploys need no dashboard
steps.

Authentication uses two GitHub secrets (values live only in
GitHub's secret store, never in this repo):

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

## Cloudflare API token

The token named `abella-old-gha-deploy` has three policies:

1. Editor on the single specified Worker `abella-old`
   (script and asset upload).
2. Workers Editor on the zone `abella-prover.org`.
3. Workers Routes Write on the zone `abella-prover.org`.

Policy 3 is required on every deploy: cf applies the
custom domain, and without it the custom-domains API
call (`.../workers/scripts/abella-old/domains/records`)
fails with a 403 (observed on the first CI run under
wrangler). The token
cannot deploy any other Worker; the apex worker
(`abella-prover` on `main`) has its own policy, and its
first creation required Admin scope (Editor cannot create
workers).

## Gotchas and history

- Staging must exclude `.github/`: before that exclusion
  was added, one deployment (`ba646be`) published the
  workflow file at `/.github/workflows/deploy.yml` for a
  few minutes. It contained no secret values. That version
  is retained by Cloudflare but unreachable (not deployed,
  and Version URLs are disabled).
- Worker versions are retained for 30 days unless among
  the 100 most recent or currently deployed; individual
  versions cannot be deleted manually.

## Verifying a deploy

    gh run watch $(gh run list --branch old --limit 1 \
        --json databaseId -q .[0].databaseId)
    curl -sI https://old.abella-prover.org/
    npx cf workers deployments list --worker abella-old

The docs site at `docs.abella-prover.org` is a separate
repo and deployment; it is not affected by this branch.
