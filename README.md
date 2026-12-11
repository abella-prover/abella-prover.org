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
- `main`: planned as a new, unrelated branch that will deploy
  the replacement site to the apex `abella-prover.org`. It
  does not exist yet and will carry its own `wrangler.toml`
  and workflow.

## Deploying

Locally (requires `rsync`, Node, and an authenticated
`wrangler login`):

    make publish          # stage into build/, then wrangler deploy
    make publish-dry-run  # stage, then wrangler deploy --dry-run
    make serve            # stage, then wrangler dev on port 8787
    make clean            # remove build/ and .wrangler/

In CI, a push to `old` runs the same staging and then deploys
with a pinned wrangler (see below).

## How staging works

`make site` runs `rsync -a --delete` from the working tree
into `build/`, so uncommitted edits are published as-is.
Excluded from staging: `.git/`, `.github/`, `.wrangler/`,
`.scratch/`, `.opencode/`, `build/` itself, `Makefile`,
`wrangler.toml`, `README.md`, `.htaccess` files (Apache-only),
`.gitignore`, `.gitattributes`, and `*.thc`/`*.out` build
artifacts. The result is 223 files (37 MB); `wrangler.toml`
points `[assets] directory` at `./build`.

## Configuration notes (`wrangler.toml`)

- `workers_dev = false` and `preview_urls = false`: no
  `workers.dev` hostname serves this site, including
  per-version URLs. The only route is the custom domain.
- `[[routes]]` with `custom_domain = true` for
  `old.abella-prover.org`; wrangler creates and maintains
  the DNS record.
- `html_handling = "auto-trailing-slash"`: legacy `.html`
  URLs redirect to their extensionless form and directory
  URLs serve `index.html`. The alternatives were tested
  and rejected: `none` 404s `/` and directory indexes,
  and `force-trailing-slash` (used by the docs site)
  breaks this site's relative links.
- `not_found_handling = "404-page"`: misses serve the
  repo-root `404.html` with a 404 status.

## Continuous deployment

`.github/workflows/deploy.yml` triggers only on pushes to
`old`. It checks out the repo, runs `make site`, and deploys
with `cloudflare/wrangler-action@v4` pinned to wrangler
`4.173.1`, under concurrency group `deploy-old` with
cancellation disabled. The workflow reads the committed
`wrangler.toml`, so deploys need no dashboard steps.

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

Policy 3 is required on every deploy: wrangler re-applies
the full route list, and without it the custom-domains API
call (`.../workers/scripts/abella-old/domains/records`)
fails with a 403 (observed on the first CI run). The token
cannot deploy any other Worker; the future apex worker
will need its own policy, and its first creation will
require Admin scope (Editor cannot create workers).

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
    npx wrangler deployments list --name abella-old

The docs site at `docs.abella-prover.org` is a separate
repo and deployment; it is not affected by this branch.
