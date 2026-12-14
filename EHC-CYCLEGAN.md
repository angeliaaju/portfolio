# EHC-CycleGAN

**Edge-HU Conditioned CycleGAN for dosimetrically accurate synthetic CT synthesis**

[Full research case study](https://angelia-one-beta.vercel.app/projects/ehc-cyclegan) · [Research presentation/report](https://github.com/angeliaaju/portfolio/blob/main/public/Edge-HU%20Conditioned%20CycleGAN.pdf)

## Research question

Can a generative model translate artifact-corrupted Cone Beam CT (CBCT) images into synthetic CT (sCT) images while preserving anatomical boundaries and tissue-specific Hounsfield Unit (HU) accuracy?

CBCT supports patient positioning in Image-Guided Radiation Therapy, but scatter, beam hardening, photon starvation and limited soft-tissue contrast can affect HU reliability. This project investigates anatomy- and physics-informed image translation as a step toward more useful synthetic CT generation.

## Dataset and setup

The experiments use the preprocessed 2DSynthRAD2025 synthetic CT dataset: paired 2D arrays at 256 × 256 resolution, normalized to [−1, 1] corresponding to a physical range of −1000 to +3000 HU. The documented pipeline uses deterministic 15% validation and 15% unseen test splits, paired geometric augmentation and evaluation after conversion back to physical HU.

## Architecture and objective

EHC-CycleGAN uses unpaired bidirectional CBCT↔CT translation with two generators and two adversarial discriminators. The generators use encoder-decoder architectures with nine residual blocks; 70 × 70 PatchGAN discriminators assess local image statistics.

The generator objective combines five components:

`L_total = λ_adv L_adv + λ_cyc L_cyc + λ_edge L_edge + λ_HU L_HU + λ_ssim L_SSIM`

The documented weights are:

| Objective | Weight |
|---|---:|
| Cycle consistency | 10.0 |
| HU-calibrated tissue fidelity | 7.5 |
| Sobel edge preservation | 5.0 |
| Structural similarity (SSIM) | 3.0 |
| LSGAN adversarial loss | 1.0 |

This combination is intended to balance plausible image synthesis with reversible structure, anatomical edge preservation and tissue-specific HU fidelity.

## Reported results

| Metric | Reported result |
|---|---:|
| Mean MAE | 38.04 HU |
| Mean SSIM | 0.9557 |
| Mean PSNR | 34.93 dB |
| Test set | 8,008 unseen slices |

## Scope

These are the metrics reported for the documented unseen test set. They should not be interpreted as evidence of clinical readiness or prospective clinical validation. The longer-term motivation is to investigate whether improved synthetic CT quality can support adaptive radiation-therapy workflows.

## Further reading

See the [full case study](https://angelia-one-beta.vercel.app/projects/ehc-cyclegan) for the detailed architecture, preprocessing, loss formulation and evaluation discussion.
