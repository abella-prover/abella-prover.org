DEPLOY ?= npx cf deploy ./build
PORT ?= 8787

.PHONY: all site serve publish publish-dry-run clean

all: site

site:
	@command -v rsync >/dev/null || { \
		echo "error: rsync is required to stage the site"; exit 1; }
	rsync -a --delete \
		--exclude '.git/' \
		--exclude '.github/' \
		--exclude '.cloudflare/' \
		--exclude '.scratch/' \
		--exclude '.opencode/' \
		--exclude 'build/' \
		--exclude 'node_modules/' \
		--exclude 'Makefile' \
		--exclude 'README.md' \
		--exclude 'cloudflare.config.ts' \
		--exclude 'package.json' \
		--exclude 'package-lock.json' \
		--exclude '.htaccess' \
		--exclude '.gitignore' \
		--exclude '.gitattributes' \
		--exclude '*.thc' \
		--exclude '*.out' \
		./ build/

serve: site
	python3 -m http.server $(PORT) --directory build

publish: site
	$(DEPLOY)

publish-dry-run:
	$(MAKE) publish DEPLOY='npx cf deploy ./build --dry-run'

clean:
	rm -rf build .cloudflare
