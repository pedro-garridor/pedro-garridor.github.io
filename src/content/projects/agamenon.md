---
title: Computational analysis of heterogeneus gastric cancer data
year: 2022
role: Data Analyst
summary: Statistical and computational analysis of biological data from a multicenter cohort of patients to identify common patterns associated with compications (venous thromboembolism) and clinical subtypes.
stack: [R, SST-RMA, eBayes, Logistic regression, Multiple testing (FDR), Linux]
---

## Problem

High-dimensional (gene expression) datasets in clinical cohorts present challenges such as multiple hypothesis testing, batch effects and strata heterogeneity. Identifying robust disease-associated patterns requires rigorous statistical frameworks that control for false discovery rates while preserving relevant signal across stratified patient groups.

## Solution

Performed differential gene expression and association analyses using R and specialized genomic statistical frameworks. Applied robust normalization (SST-RMA), empirical Bayes methods (eBayes) and stratified statistical testing to identify VTE-associated genes. Integrated multivarate logistic regression models and pathway enrichment analysis to evaluate biological relevance across clinical subtypes.

## Impact

* Identified gene expression signatures associated with thrombosis risk in advanced gastric cancer patients.
* Integrated multi-cohort clinical and transcriptomic datasets for subtype-stratified analysis.
* Applied robust statistical frameworks for high-dimensional biological data analysis.
* Contributed to understanding of molecular mechanisms linking hemostasis and cancer progression.

![Selected genes from the stratified analysis by Lauren histopathological subtypes. Differential expression of these genes between individuals with thrombosis and controls is shown](../../assets/projects/agamenon.png)

*Figure 1. Selected genes from the stratified analysis by Lauren histopathological subtypes. Differential expression of these genes between individuals with thrombosis and controls is shown. Obtained from Zaragoza-Huesca, D., Garrido-Rodríguez, P., et al. (2022)*

## Related Publications

`Zaragoza-Huesca, D., Garrido-Rodríguez, P., Jiménez-Fonseca, P., Martínez de Castro, E., Sánchez-Cánovas, M., Visa, L., Custodio, A., Fernández-Montes, A., Peñas-Martínez, J., Morales del Burgo, P., Gallego, J., Luengo-Gil, G., Vicente, V., Martínez-Martínez, I., & Carmona-Bayonas, A. (2022). Identification of Thrombosis-Related Genes in Patients with Advanced Gastric Cancer: Data from AGAMENON-SEOM Registry. Biomedicines, 10(1), 148.`

DOI: [10.3390/biomedicines10010148](https://doi.org/10.3390/biomedicines10010148)
