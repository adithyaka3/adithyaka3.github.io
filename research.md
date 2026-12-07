---
layout: page
title: Research
permalink: /research/
description: Research on online geometric packing and covering, heavy-tailed multi-armed bandits, and monsoon rainfall prediction.
# How this page is written: each project is a heading ("##", or "###" under
# Other projects), a details line followed by {: .meta} (lab · advisor · dates),
# and short paragraphs that open with the result. A list of results is a
# definition list: the problem on one line, then a line starting with ": "
# for the result, and another ": " line for how it was obtained.
---

I work on online algorithms, mainly online geometric packing and covering, where the central challenge is finding the right placement rules and the worst-case instances that limit them.

## Online geometric packing and covering

Algorithms, Complexity and Optimization Lab, IISc&nbsp;· Advisor: [Prof.&nbsp;Arindam Khan](https://www.csa.iisc.ac.in/~arindamkhan/)&nbsp;· May&nbsp;2026&nbsp;–&nbsp;present
{: .meta}

Objects arrive one at a time and must be placed immediately and permanently, without knowledge of future arrivals.

### Covering the unit cube by cubes

We give a deterministic online algorithm that covers the unit cube whenever the incoming cubes have total volume at least **8.65**. The previous best bound, 9.843, is due to Lassak (2002) and stood for more than two decades; the known lower bound is&nbsp;7.

We prove a tight bound for a power-cost version of online square covering, in which a square of side *s* costs *s*³ instead of its area *s*²; this gives a new way to cover the cube using square covering.

Poster at the [Workshop on Recent Advances in Algorithms](https://web.iitd.ac.in/~keerti/algo-fsttcs2026/), affiliated with FSTTCS&nbsp;2026; manuscript in preparation.

### Results on packing

Minimum-area packing of rectangles
: An asymptotically tight bound of Θ(√α) on the competitive ratio of the column-based algorithm of Abrahamsen and Beretta (2021), for rectangles with aspect ratio at most&nbsp;α.
: We sharpen its analysis with a new lemma and a threshold function.

Area packing of convex objects
: An O(√n) bound, improving O(√n&nbsp;log²&nbsp;n) and matching the order of the known lower&nbsp;bound.
: We sharpen the analysis with a different threshold function.

Square bin packing with rotations
: An asymptotic competitive ratio of about 2.093, improving 2.306, and a lower bound of&nbsp;1.6.
: We construct packing templates that let one-dimensional Super Harmonic techniques apply to squares with arbitrary rotations, and an adversarial sequence that gives the lower bound.

Packing squares into a square
: A critical density of at least 0.45 for Brubach's online square-packing algorithm, improving the published bound of 0.40.
: We tighten its analysis. The critical density is the total area of squares the algorithm is guaranteed to pack into a unit square.

## Heavy-tailed multi-armed bandits

Course research project, Multi-Armed Bandits&nbsp;· Advisor: [Prof.&nbsp;Shubhada Agrawal](https://sites.google.com/view/shubhada-agrawal/home)&nbsp;· Aug&nbsp;2026&nbsp;–&nbsp;present
{: .meta}

We modify the IMED algorithm for regret minimization with heavy-tailed rewards and prove that the resulting algorithm is asymptotically optimal: its regret matches the Burnetas–Katehakis lower bound. The only assumption on each arm is a known bound on its (1+ε)-th moment.

IMED relies on empirical means, which can be far from the true means under heavy tails. We construct a new mean estimator based on KL projection and use it to modify the IMED index.

In experiments on two-armed generalized Pareto bandits, the algorithm runs faster than KL-inf-UCB in every setting we tested, and has lower regret except under extremely heavy tails (very small&nbsp;ε).

## Indian summer monsoon prediction

Centre for Atmospheric and Oceanic Sciences, IISc&nbsp;· Advisor: [Prof.&nbsp;Ravi Nanjundiah](https://caos.iisc.ac.in/ravi.html)&nbsp;· May&nbsp;–&nbsp;Dec&nbsp;2025
{: .meta}

With collaborators at ARTPARK, IISc, we predicted annual Indian summer monsoon rainfall months in advance from large-scale global climate data.

I built a PyTorch pipeline in which autoencoders learned compact features from climate variables and XGBoost predicted rainfall from those features, and proposed a sliding-window approach to capture temporal patterns. We evaluated the model on recent India Meteorological Department data and other climate datasets.

Poster at the M.&nbsp;S.&nbsp;Swaminathan Centenary International Conference, New Delhi (August&nbsp;2025).

## Other projects

### Balanced graph coloring via the power of k choices

Jan&nbsp;–&nbsp;Apr&nbsp;2026
{: .meta}

I adapted the power-of-k-choices heuristic from balls-into-bins load balancing to parallel graph coloring. In parallel Louvain community detection, it gave more balanced color classes than First Fit and faster runtimes on skewed graphs, but added overhead on denser graphs.

### MAVERIK: multimodal video retrieval

2025
{: .meta}

A search engine that maps natural-language queries to timestamps in videos by indexing objects, on-screen text, speech and generated frame captions.

### Conformal prediction

Course study project&nbsp;· Jan&nbsp;–&nbsp;Apr&nbsp;2025
{: .meta}

I studied conformal prediction following Angelopoulos et al. and tested empirically whether its prediction sets contain the true outcome as often as the theory guarantees, across several models and significance levels from 0.01 to&nbsp;0.5.

### PowerSGD for distributed training

Course study project&nbsp;· Jan&nbsp;–&nbsp;Apr&nbsp;2025
{: .meta}

I studied the low-rank gradient compression of PowerSGD (Vogels, Karimireddy, and Jaggi, 2019) and built a prototype that emulates distributed training, with multiple processes acting as worker nodes.
