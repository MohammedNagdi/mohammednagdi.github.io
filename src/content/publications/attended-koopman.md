---
title: "Learning the Koopman Operator using Attention Free Transformers"
authors:
  - "Mohammed Nagdi"
  - "Evangelos-Marios Nikolados"
  - "Alexey Yermakov"
  - "Mars Gao"
  - "Nathan Kutz"
  - "Filippo Menolascina"
venue: "arXiv"
year: 2026
status: "Preprint"
links:
  - label: "Preprint"
    href: "https://arxiv.org/abs/2606.23957"
  - label: "Project"
    href: "/research/attended-koopman/"
abstract: "Koopman autoencoders represent nonlinear dynamics in a latent space with linear evolution, but prediction errors can accumulate during long rollouts. This work combines attention-free latent memory with dynamic re-encoding. The memory block uses recent latent states to refine predictions, while change-point triggers identify when a trajectory should be projected back onto the learned manifold. Experiments on the Duffing oscillator, Repressilator, and IRMA systems compare forecasting accuracy and inference latency against Koopman, attention-based, and recurrent baselines, including ablations of the re-encoding policies."
bibtex: |
  @misc{nagdi2026koopman,
    title = {Learning the Koopman Operator using Attention Free Transformers},
    author = {Nagdi, Mohammed and Nikolados, Evangelos-Marios and Yermakov, Alexey and Gao, Mars and Kutz, Nathan and Menolascina, Filippo},
    year = {2026},
    eprint = {2606.23957},
    archivePrefix = {arXiv},
    primaryClass = {cs.LG},
    doi = {10.48550/arXiv.2606.23957},
    url = {https://arxiv.org/abs/2606.23957}
  }
---
