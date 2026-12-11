DEPLOY ?= npx wrangler deploy
PORT ?= 8787

.PHONY: all site serve publish publish-dry-run clean

all: site

site:
	@command -v rsync >/dev/null || { \
		echo "error: rsync is required to stage the site"; exit 1; }
	rsync -a --delete \
		--exclude '.git/' \
		--exclude '.github/' \
		--exclude '.wrangler/' \
		--exclude '.scratch/' \
		--exclude '.opencode/' \
		--exclude 'build/' \
		--exclude 'Makefile' \
		--exclude 'README.md' \
		--exclude 'wrangler.toml' \
		--exclude '.htaccess' \
		--exclude '.gitignore' \
		--exclude '.gitattributes' \
		--exclude '*.thc' \
		--exclude '*.out' \
		./ build/

serve: site
	npx wrangler dev --port $(PORT)

publish: site
	$(DEPLOY)

publish-dry-run:
	$(MAKE) publish DEPLOY='npx wrangler deploy --dry-run'

clean:
	rm -rf build .wrangler
