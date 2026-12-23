---
title: Benchmarking of AI results for biological structures
year: 2024
role: Data Engineer
summary: Evaluation of AI-predicted biological structures to capture mutation-induced changes associated with disease.
stack: [Python, AlphaFold, Maestro Desmond, Linux, HPC]
---

## Problem

Serpins have highly conserved structures, where small changes can induce large-scale structural malformations. However, predicting these effects remains computationally challenging. Despite advances in in the field (e.g. AlphaFold), it is unclear whether these methods can accurately capture conformational shifts in serpins.

## Solution

Integrated validated datasets with computational structural modeling approaches. Generated reference and mutant serpin structures using AlphaFold and performed long-timescale simulations under conditions designed to induce conformational transitions. Compared predicted stability and conformational behavior across variants.

## Impact

- Evaluated the limitations of state-of-the-art, AI-based protein structure prediction methods.
- Demonstrated that AlphaFold converge toward standard conformations even for experimentally validated destabilizing changes.
- Provided evidence highlighting the need for improved computational strategies for flexible protein systems such as serpins.
- Contributed to peer-reviewed research in structural biology and computational biophysics.

![Comparison of AlphaFold predictions for wild-type antithrombin versus selected mutants](../../assets/projects/af-variants-mutations.png)

*Figure 1. Comparison of AlphaFold predictions for wild-type antithrombin versus selected mutants. Obtained from P. Garrido-Rodríguez (2025).*

## Related Publications

- `P. Garrido-Rodríguez, “Aplicación de la bioinformática en la descripción y resolución de patologías hematológicas y mecanismos biológicos relacionados,” Ph.D dissertation, Universidad de Murcia, Spain, 2025.`

    - Handle: [https://hdl.handle.net/10201/152160](https://hdl.handle.net/10201/152160)

- `Garrido-Rodríguez, P., Carmena-Bargueño, M., de la Morena-Barrio, M. E., Bravo-Pérez, C., de la Morena-Barrio, B., Cifuentes-Riquelme, R., Lozano, ML., Pérez-Sánchez, H. & Corral, J. (2024). Analysis of AlphaFold and molecular dynamics structure predictions of mutations in serpins. Plos one, 19(7), e0304451.`

    - DOI: [10.1371/journal.pone.0304451](https://doi.org/10.1371/journal.pone.0304451)
