---
title: "Attended-Koopman"
summary: "Attention-free latent memory and dynamic re-encoding in a Koopman autoencoder to reduce drift in long-horizon forecasts."
meta: "Scientific machine learning · arXiv preprint"
year: 2026
featured: 1
links:
  - label: "Preprint"
    href: "https://arxiv.org/abs/2606.23957"
  - label: "Code"
    href: "https://github.com/MohammedNagdi/Attended-Koopman"
figure:
  src: /assets/duffing.png
  alt: "Two dimensions of a Duffing oscillator trajectory, comparing ground truth with attention-free and multi-head attention forecasts."
  caption: "Duffing benchmark · Nagdi et al., Fig. 3b"
  width: 1189
  height: 788
  style: plot
---

## Research question

Can a Koopman autoencoder make long-horizon predictions without gradually drifting away from the learned dynamics?

## Approach

Our model uses an attention-free block to aggregate recent latent states before each Koopman update. We also tested change-point triggers that re-encode predictions when the latent trajectory drifts.

## Evaluation

The preprint compares the model with Koopman, attention, and recurrent baselines across Duffing, Repressilator, and IRMA benchmarks. The figure above shows the Duffing oscillator comparison. The paper reports results by benchmark, metric, and forecast horizon.
