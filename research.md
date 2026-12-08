---
layout: page
title: Research
permalink: /research/
description: Research on online geometric packing and covering, heavy-tailed multi-armed bandits, and monsoon rainfall prediction.
# How this page is written:
# - Each project is a panel: <section class="project" markdown="1"> ...
#   </section>. Inside it: a topic label followed by {: .eyebrow}, the "##"
#   heading, a details line followed by {: .meta} (lab · advisor · dates),
#   then the content. Keep blank lines around the <section> tags.
# - Results inside a project are "###" headings; a thin line separates them.
#   A bound result can add a chart of the range known before and now; see
#   _includes/range-chart.html.
# - Shorter results use _includes/result.html: a title, a "before → after"
#   figure, and a sentence or two.
# - Label/description rows (Setting, Idea, Result, ...) are a Markdown
#   definition list (a label line, then ": " and the text) ending with
#   {: .facts} on the line after the last description. Put a blank line
#   between pairs.
# - Side projects are small cards under "Other projects".
# - The links under the first paragraph jump to the "##" headings; if you
#   rename a heading, update its link.
---

I work on online algorithms, mainly online geometric packing and covering, where the central challenge is finding the right placement rules and the worst-case instances that limit them.

<nav class="toc" aria-label="On this page">
<a href="#online-geometric-packing-and-covering">Packing and covering</a>
<a href="#heavy-tailed-multi-armed-bandits">Heavy-tailed bandits</a>
<a href="#indian-summer-monsoon-prediction">Monsoon prediction</a>
<a href="#other-projects">Other projects</a>
</nav>

<section class="project" markdown="1">

Online algorithms
{: .eyebrow}

## Online geometric packing and covering

Algorithms, Complexity and Optimization Lab, IISc&nbsp;· Advisor: [Prof.&nbsp;Arindam Khan](https://www.csa.iisc.ac.in/~arindamkhan/)&nbsp;· May&nbsp;2026&nbsp;–&nbsp;present
{: .meta}

Objects arrive one at a time and must be placed immediately and permanently, without knowledge of future arrivals.

### Covering the unit cube by cubes

We give a deterministic online algorithm that covers the unit cube whenever the incoming cubes have total volume at least **8.65**. The previous best bound, 9.843, is due to Lassak (2002) and stood for more than two decades; the known lower bound is&nbsp;7.

{% include range-chart.html was_lo="7" was_hi="9.843" now_lo="7" now_hi="8.65" caption="Range for the total volume that guarantees a cover." %}

The key step is a tight bound for a power-cost version of online square covering, in which a square of side *s* costs *s*³ instead of its area *s*²; this gives a new way to cover the cube using square covering.
{: .how}

Poster at the [Workshop on Recent Advances in Algorithms](https://web.iitd.ac.in/~keerti/algo-fsttcs2026/), affiliated with FSTTCS&nbsp;2026&nbsp;· manuscript in preparation
{: .meta}

### Square bin packing with rotations

Squares that may be rotated by any angle arrive online and are packed into unit bins. We improve the asymptotic competitive ratio from 2.306 to about **2.093**, and give the first lower bound for the problem, 1.6.

{% include range-chart.html was_lo="1" was_hi="2.306" now_lo="1.6" now_hi="2.093" caption="Range for the best possible asymptotic competitive ratio. Before this work, only the trivial lower bound of 1 was known." %}

We construct packing templates that let one-dimensional Super Harmonic techniques apply to squares with arbitrary rotations, and an adversarial sequence that gives the lower bound.
{: .how}

### More results on packing

<div class="results">
{% include result.html title="Packing squares into a square" before="0.40" after="0.45" text="Critical density of Brubach's online square-packing algorithm: the total area of squares it is guaranteed to pack into a unit square. We tighten its analysis." %}
{% include result.html title="Area packing of convex objects" before="O(√n log² n)" after="O(√n)" text="Matches the order of the known lower bound. We sharpen the analysis with a different threshold function." %}
{% include result.html title="Minimum-area packing of rectangles" after="Θ(√α), tight" text="Competitive ratio of the column-based algorithm of Abrahamsen and Beretta (2021), for rectangles with aspect ratio at most α. We sharpen its analysis with a new lemma and a threshold function." %}
</div>

</section>

<section class="project" markdown="1">

Online learning
{: .eyebrow}

## Heavy-tailed multi-armed bandits

Course research project, Multi-Armed Bandits&nbsp;· Advisor: [Prof.&nbsp;Shubhada Agrawal](https://sites.google.com/view/shubhada-agrawal/home)&nbsp;· Aug&nbsp;2026&nbsp;–&nbsp;present
{: .meta}

Setting
: Regret minimization when rewards are heavy-tailed. The only assumption on each arm is a known bound on its (1+ε)-th moment.

Idea
: IMED relies on empirical means, which can be far from the true means under heavy tails. We construct a new mean estimator based on KL projection and use it to modify the IMED index.

Result
: The modified algorithm is asymptotically optimal: its regret matches the Burnetas–Katehakis lower bound.

Experiments
: On two-armed generalized Pareto bandits, it runs faster than KL-inf-UCB in every setting we tested, and has lower regret except under extremely heavy tails (very small&nbsp;ε).
{: .facts}

</section>

<section class="project" markdown="1">

Machine learning
{: .eyebrow}

## Indian summer monsoon prediction

Centre for Atmospheric and Oceanic Sciences, IISc&nbsp;· Advisor: [Prof.&nbsp;Ravi Nanjundiah](https://caos.iisc.ac.in/ravi.html)&nbsp;· May&nbsp;–&nbsp;Dec&nbsp;2025
{: .meta}

With collaborators at ARTPARK, IISc, we predicted annual Indian summer monsoon rainfall months in advance from large-scale global climate data.

<ol class="flow" aria-label="Prediction pipeline">
<li><span>Climate data</span></li>
<li><span>Autoencoders</span></li>
<li><span>Features</span></li>
<li><span>XGBoost</span></li>
<li><span>Rainfall forecast</span></li>
</ol>

Method
: I built the pipeline in PyTorch: autoencoders learn compact features from climate variables, and XGBoost predicts rainfall from them. I proposed a sliding-window approach to capture temporal patterns.

Evaluation
: Recent India Meteorological Department data and other climate datasets.

Presented
: Poster at the M.&nbsp;S.&nbsp;Swaminathan Centenary International Conference, New Delhi (August&nbsp;2025).
{: .facts}

</section>

## Other projects

<div class="cards" markdown="1">

<div class="card" markdown="1">

### Balanced graph coloring via the power of k choices

Jan&nbsp;–&nbsp;Apr&nbsp;2026
{: .meta}

I adapted the power-of-k-choices heuristic from balls-into-bins load balancing to parallel graph coloring. In parallel Louvain community detection, it gave more balanced color classes than First Fit and faster runtimes on skewed graphs, but added overhead on denser graphs.

</div>

<div class="card" markdown="1">

### MAVERIK: multimodal video retrieval

2025
{: .meta}

A search engine that maps natural-language queries to timestamps in videos by indexing objects, on-screen text, speech and generated frame captions.

</div>

<div class="card" markdown="1">

### Conformal prediction

Course study project&nbsp;· Jan&nbsp;–&nbsp;Apr&nbsp;2025
{: .meta}

I studied conformal prediction following Angelopoulos et al. and tested empirically whether its prediction sets contain the true outcome as often as the theory guarantees, across several models and significance levels from 0.01 to&nbsp;0.5.

</div>

<div class="card" markdown="1">

### PowerSGD for distributed training

Course study project&nbsp;· Jan&nbsp;–&nbsp;Apr&nbsp;2025
{: .meta}

I studied the low-rank gradient compression of PowerSGD (Vogels, Karimireddy, and Jaggi, 2019) and built a prototype that emulates distributed training, with multiple processes acting as worker nodes.

</div>

</div>
