---
layout: page.njk
title: Examples
lead: Formalizations included in the Abella distribution
---

## Process calculi

- *The π-calculus*
  - [Finite π-calculus](process-calculi/pic_two_level/index.html) overview
    - [An example of bisimulation checking for the π-calculus](process-calculi/pic_two_level/pic.html)
    - [Simulation and bisimulation for the π-calculus](process-calculi/pic_two_level/finite-pic.html)
    - [Simulation in the finite π-calculus is a "pre-congruence"](process-calculi/pic_two_level/finite-pic-cong.html)
  - Bisimulation-up-to for the π-calculus with replication
    - [Basic definitions](process-calculi/pic/pic_core.html)
    - [Bisimulation up to bisimilarity](process-calculi/pic/pic_bisim.html)
  - Relating the π-calculus and the λ-calculus (contributed by Horace Blanc)
    - [The linear substitution calculus](process-calculi/pic_lambda/lsc.html)
    - [Definition of the π-calculus](process-calculi/pic_lambda/picalc.html)
    - [Proof that structural equivalence is a bisimulation](process-calculi/pic_lambda/picalc_str_eq_is_bisimulation.html)
    - [The translation from λ-calculus to the π-calculus](process-calculi/pic_lambda/trans.html)
    - [Proof that the translation is a bisimulation](process-calculi/pic_lambda/trans_is_bisimulation.html)
- *The Calculus of Communicating Systems (CCS)*
  - Bisimulation-up-to
    - [Basic definitions](process-calculi/ccs/ccs_core.html)
    - [Bisimulation up to bisimilarity](process-calculi/ccs/ccs_bisim.html) and [some examples](process-calculi/ccs/ccs_bisim_examples.html)
    - [CCS contexts are faithful](process-calculi/ccs/ccs_ctx.html)
    - [Bisimulation up to context](process-calculi/ccs/ccs_context.html)
    - [Bisimulation up to bisimilarity and context](process-calculi/ccs/ccs_bisim_context.html) and [some examples](process-calculi/ccs/ccs_bisim_context_examples.html)
  - A [two-level presentation](process-calculi/ccs_two_level/ccs.html)
- [Meta-theory of *session types as processes*](process-calculi/session_types/sess.html)

## Programming languages

- POPLmark Challenge 1a: transitivity of subtyping for system F<sub>sub</sub>
  - [The exact challenge, in a first-order specification](programming-languages/poplmark-1a.html)
- [POPLmark Challenge 2a: progress and preservation of system F<sub>sub</sub>](programming-languages/poplmark-2a.html)
- [Evaluation by explicit substitution](programming-languages/ees.html)
- [PCF: Programming language for Computable Functions](programming-languages/pcf.html)
- [Soundness of Howe's method for open (applicative) bisimilarity](programming-languages/howe/howe.html), demonstrating how to quantify over simultaneous substitutions

## Logic

- [Cut-admissibility for LJ](logic/cut.html)
- [Equivalence of natural deduction, Hilbert calculus, and sequent calculus for the implication fragment of minimal logic](logic/equiv.html)
- [Correctness and completeness of focusing for the implication fragment of minimal logic](logic/focus.html)
- Explicit two-level reasoning
  - [Meta-Theory of the restricted HH that allows only dynamic addition of atomic formulas](logic/seq.html)
  - [Meta-Theory of the full HH](logic/hh_meta.html)

## The λ-calculus

- Normalization for simply-typed terms
  - [Strong normalization](lambda-calculus/normalization/stlc-strong-norm.html)
  - [Weak normalization](lambda-calculus/normalization/stlc-weak-norm.html)
- [Preservation of strong normalization for a variant of the λσ-calculus](lambda-calculus/exsub-sn/)
- [Church-Rosser](lambda-calculus/cr.html)
- [Standardization](lambda-calculus/sred.html)
- [Evaluation and typing](lambda-calculus/eval.html)
- Type uniqueness for simply-typed terms
  - [With standard techniques](lambda-calculus/type-uniq/type-uniq.html)
  - [With explicit freshness predicate](lambda-calculus/type-uniq/type-uniq-fresh.html)
  - [Without using the specification logic](lambda-calculus/type-uniq/type-uniq-single.html)
  - [Without using nominal abstraction](lambda-calculus/type-uniq/type-uniq-lg.html)
- [Type-preservation for Curry-style System F](lambda-calculus/fcurry/fcurry.html) (contributed by [Ahn Ki Yung](http://kyagrd.github.io/))
- Term structure
  - Equivalence on terms based on paths in lambda terms, available in two versions:
    - [Second-order version for static terms](lambda-calculus/term-structure/path.html)
    - [Higher-order version for terms up to marked β-reduction](higher-order/breduce.html)
  - [Partitioning into normal and non-normal form](lambda-calculus/term-structure/normal.html)
  - Determinism of translation between HOAS and de Bruijn representations, available in two flavors of specifications:
    - [First-order version](lambda-calculus/term-structure/debruijn.html)
    - [Higher-order version](higher-order/debruijn_ho.html)

## First-order reasoning

- [Properties of lists](first-order/lists.html)
- [Addition is associative and commutative](first-order/add.html)
- [Totality of the Ackermann function](first-order/ackermann.html)
- [Totality of GCD relation](first-order/gcd.html)
- [Every natural number is even or odd](first-order/even-odd.html)

## Miscellaneous

- [Higher-order logic programming](misc/higher-order.html)
- [Arbitrary cascading (simultaneous) substitutions](misc/cascade.html)
- [Equivalence of single and double eigenvariable definitions of copy](misc/copy.html)
- [Results on possibly infinite natural numbers](misc/conat.html)
- [Results on possibly infinite lists](misc/colist.html)
- [Correctness of higher-order pattern unification based substitution](misc/subst.html)
- [Co-induction in relational semantics](misc/umt.html)
