---
layout: page.njk
title: Install Abella
lead: Current release v2.1.0 (December 11, 2026). Install via OPAM or try Abella online.
---

## Install via OPAM

The recommended way to install Abella is through [OPAM](https://opam.ocaml.org/), the OCaml package manager:

```bash
opam install abella
```

### Requirements

- An [OCaml](https://ocaml.org/) installation (version **{{ site.ocamlMinVersion }}** or later) managed via OPAM.

## Try Without Installing

If you want to try Abella immediately without setting up OCaml locally, open **[Abella Web](https://web.abella-prover.org/)** to write and verify proofs directly in your browser.

## Development Snapshot

Abella is actively developed on [GitHub](https://github.com/abella-prover/abella). To try the latest development version:

- Clone the repository:
  ```bash
  git clone https://github.com/abella-prover/abella.git
  ```
- Or download a snapshot archive directly as a [tarball](https://github.com/abella-prover/abella/archive/master.tar.gz) or [zip](https://github.com/abella-prover/abella/archive/master.zip).

## Release Notes & Migration

- **Changelog**: Significant changes between versions are recorded in the [changelog](https://old.abella-prover.org/changelog.html) and on [GitHub Releases](https://github.com/abella-prover/abella/releases).
- **Upgrading old scripts**: Instructions for adapting pre-2.0.x proof scripts to 2.0.x+ are available in the [migration guide](https://old.abella-prover.org/updating_scripts.html).
- **Prior releases**: Older tarballs and archives remain accessible on the [prior releases page](https://old.abella-prover.org/oldversions.html) (not actively supported).

## Next Steps

Once installed, head to [docs.abella-prover.org](https://docs.abella-prover.org/) for tutorials, editor integration, and the full language reference.
