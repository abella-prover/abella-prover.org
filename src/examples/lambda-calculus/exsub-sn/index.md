---
layout: page.njk
title: Preservation of strong normalization for a variant of the λσ-calculus
---

[← back to examples](/examples/)

by Anders Schack-Nielsen

The λσ-calculus is an explicit substitution calculus for
the λ-calculus. Paul-André Mellies showed that a
strongly normalizing term in the λ-calculus is not necessarily
strongly normalizing in the λσ-calculus. In this
work, Anders Schack-Nielsen showed that a simple restriction on the
λσ-calculus recovers this *preservation of strong
normalization* property. Schack-Nielsen formalized this result
in Abella and reported the results in this [tech
report](ITU-TR-2011-150.pdf) (ITU-TR-2011-150, a revised version
of ITU-TR-2010-132),
which was included in his [Ph.D. thesis](https://www.cs.cmu.edu/~fp/theses/schack-nielsen11.pdf). The
Abella development files are listed below.

<dl>
  <dt><a href="add.html"><strong>add</strong></a></dt>
  <dd>Proves basic properties of addition and ordering on natural numbers used for de Bruijn index arithmetic throughout the development.</dd>
  <dt><a href="sigma-strong.html"><strong>sigma-strong</strong></a></dt>
  <dd>Proves strong normalization of the σ-fragment by translating terms and substitutions into collapsed expressions and showing every expression is strongly normalizing.</dd>
  <dt><a href="lambda-sigma.html"><strong>lambda-sigma</strong></a></dt>
  <dd>Transfers expression-level strong normalization back to λσ to show every term and substitution is σ-strongly normalizing.</dd>
  <dt><a href="multistep.html"><strong>multistep</strong></a></dt>
  <dd>Develops the multi-step σ-reduction relations, including congruence, transitivity, preservation, and inversion lemmas used for normal forms and confluence.</dd>
  <dt><a href="snf.html"><strong>snf</strong></a></dt>
  <dd>Defines σ-normal forms and proves every term and substitution reduces to one, relating them to the weak-head normal forms used for β-reduction.</dd>
  <dt><a href="conf.html"><strong>conf</strong></a></dt>
  <dd>Proves local confluence of the σ-fragment and lifts it by strong normalization to full confluence and unique σ-normal forms.</dd>
  <dt><a href="beta.html"><strong>beta</strong></a></dt>
  <dd>Defines β-reduction on σ-normal forms and proves that β-steps in λσ project to β-steps on σ-normal forms, the key step toward preservation of strong normalization.</dd>
  <dt><a href="typing.html"><strong>typing</strong></a></dt>
  <dd>Proves subject reduction for simply-typed λσ, showing that reduction preserves typing for terms and substitutions.</dd>
  <dt><a href="beta-sn.html"><strong>beta-sn</strong></a></dt>
  <dd>Proves strong normalization of simply-typed σ-normal forms under β-reduction via a Girard-style logical relation.</dd>
  <dt><a href="strong-norm.html"><strong>strong-norm</strong></a></dt>
  <dd>Combines projection and β-normalization to prove preservation of strong normalization and strong normalization of all well-typed λσ terms and substitutions.</dd>
  <dt><a href="strong-ext.html"><strong>strong-ext</strong></a></dt>
  <dd>Extends strong normalization to the generalized reduction relation allowing bounded closure-congruence steps and proves it normalizing for well-typed terms at every bound.</dd>
</dl>
