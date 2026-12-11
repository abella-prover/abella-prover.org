---
layout: home.njk
title: Abella
description: Abella is an interactive theorem prover based on lambda-tree syntax for reasoning about programming languages and logical systems with binding.
---

## Overview

Abella is an interactive theorem prover based on **λ-tree syntax** (higher-order abstract syntax). It is designed for reasoning about the meta-theory of programming languages, operational semantics, type systems, and other logical systems that manipulate objects with binding.

Abella uses a **two-level logic** approach to reasoning:

- **Specification logic**: Systems are specified in the logic of higher-order hereditary Harrop formulas using λ-tree syntax. This executable fragment is a subset of [λProlog](https://www.lix.polytechnique.fr/Labo/Dale.Miller/lProlog/) (see [Teyjus](http://teyjus.cs.umn.edu/) for an implementation).
- **Reasoning logic**: Abella's meta-logic extends intuitionistic proof theory with inductive and coinductive definitions, λ-tree syntax, and the ∇ (*nabla*) quantifier for generic judgments. It embeds the semantics of the specification logic as a definition, enabling direct meta-theoretic proofs over specifications.

See the [Examples](/examples/) page for an overview of formalizations shipped with Abella, or experiment directly in your browser with [Abella Web](https://web.abella-prover.org/).

## Further Reading & Community

- **Journal tutorial**: A comprehensive tutorial on Abella published in the [*Journal of Formalized Reasoning*](https://jfr.unibo.it/article/view/4650).
- **Foundations talk**: Dale Miller's Banff 2025 talk, [*Proof Theory and Type Theory: Distinct Foundations for Designing Proof Assistants*](https://old.abella-prover.org/papers/banff2025.pdf) ([workshop page](https://www.birs.ca/events/2025/5-day-workshops/25w5406)), comparing Abella with type-theoretic proof assistants such as Rocq and Agda.
- **Publications**: See the [core Abella publications](/about/#publications) and the curated list of [published papers formalized in Abella](https://old.abella-prover.org/abella-uses.html).
- **Support**: Report bugs and feature requests on the [GitHub issue tracker](https://github.com/abella-prover/abella/issues), or join discussions on the [Abella mailing list](https://groups.google.com/group/abella-theorem-prover).
- **Archive**: Legacy pages, older walkthroughs, and historical artifacts remain available at [old.abella-prover.org](https://old.abella-prover.org/).
