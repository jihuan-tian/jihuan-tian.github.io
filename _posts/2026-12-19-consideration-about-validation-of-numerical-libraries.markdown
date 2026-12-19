---
layout: post
title: Consideration about validation of numerical libraries
date: 2026-12-19
categories: [thoughts]
tags: [algorithm-development]
mathjax: false
---

In my opinion, to prove or verify if a numerical library is correctly implemented needs much more work than coding itself. When the numerical library grows to a large scale, even a direct proof or verification is not possible, and we can only increase the fidelity of correctness by running more carefully designed test cases.

Whether such validation can be delegated to AI is still unknown. At least I don&rsquo;t have enough confidence about it. For pure mathematics, Lean has been successfully adopted to formalize theorems and proofs, and LLM based AI has generated Lean code to prove Holy Grail problems like Riemann&rsquo;s hypothesis.

For the implementation of numerical methods, it seems rule or logic based machine verification is still not possible. Meanwhile, there is no absolute and strict definition of correctness, but only error control with respect to an unknown real solution or relative error between successive iterations. Actually, we are facing results perturbed by noises from spatial discretization, time discretization, finite element discretization, machine errors as well as man-made mistakes. In additional, we often can only resort to &ldquo;weak&rdquo; inequalities instead of &ldquo;strong&rdquo; identities during validation.

Therefore, I think code review by humans is still necessary for numerical libraries as well as safety related software (actually, mathematical correctness is also a kind of safety).

At first, human review is required for each derivation and implementation step. This is attacking the validation issue from the positive direction. And it may need several rounds.

Second, we need to design a set of unit test cases, which include

-   checking numerical error by comparing with analytical solutions;
-   measuring the convergence rate, which should be consistent with theoretical estimate.
-   making assertions of inequality constraints for related quantities.

Test case based solution can be considered as validation from the reverse direction. It cannot ensure 100% correctness, since an inappropriately implemented algorithm may still produce correct results due to error cancelling.

Finally, we can ask AI to check the source code for an additional safety.

{{ "2026-12-19-consideration-about-validation-of-numerical-libraries" | backlink }}
