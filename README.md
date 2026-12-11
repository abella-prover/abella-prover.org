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

To preview or deploy with Wrangler (requires an authenticated `wrangler login`):

```bash
npm run preview
npm run deploy:dry-run
npm run deploy
```

## Deployment

Pushes to `main` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds `_site/` with Eleventy and deploys the `abella-prover` Worker to `abella-prover.org` using `cloudflare/wrangler-action@v4`.

Required GitHub repository secrets:

- `CLOUDFLARE_API_TOKEN` (with Workers Scripts/Assets edit permission for `abella-prover`, plus Workers Editor and Workers Routes Write on the `abella-prover.org` zone)
- `CLOUDFLARE_ACCOUNT_ID`
