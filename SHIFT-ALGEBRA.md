# Shift Algebra

**Forecasting classifier behaviour under composed image transformations**

[Full research case study](https://angelia-one-beta.vercel.app/projects/shift-algebra) · [Research report](https://github.com/angeliaaju/portfolio/blob/main/public/ShiftAlgebra.pdf)

## Research question

Can measurements from clean images, individual transformations and directed transformation pairs predict how a fixed classifier will behave under longer, held-out transformation sequences?

Shift Algebra is a **second-stage forecasting layer**: it does not modify the underlying classifier. It uses a compact calibration design to estimate the effects of longer compositions, including interactions that cannot be explained by simply adding the effects of individual transformations.

## Method

For a metric (M) and a directed transformation pair (i \rightarrow j), the pairwise interaction residual is:

`r(i→j) = M(i∘j) − M(i) − M(j) + M(clean)`

The full-pair calibration design measures 15 unordered pairs (30 directed measurements) per model. Features combine directed and symmetrized pair summaries, independent-retention and envelope baselines, composition descriptors and model metadata. Separate regularized ridge-regression heads forecast six behavioural coordinates:

- Classification margin
- Penultimate-feature centroid drift
- Expected Calibration Error (ECE)
- Balanced accuracy
- Overall accuracy
- Mean confidence

Longer transformation sequences are held out from the calibration inputs. The forecasting model and analysis protocol are frozen before sealed confirmation outcomes are scored.

## Reported results

On the sealed CIFAR-100 synthetic-transformation benchmark:

| Measure | Reported result |
|---|---:|
| Macro normalized six-coordinate MAE | 0.554 → 0.254 |
| Relative MAE reduction | 54.2% |
| Model-rank Spearman correlation | 0.302 → 0.811 |
| Accuracy top-one selection regret | 1.560 → 0.382 percentage points |
| Transfer to six unseen architecture families | 64.3% lower MAE, without refitting |

## Scope and limitations

These results are from synthetic-transformation experiments on CIFAR-100. The six-family transfer is within CIFAR-100 and the same transformation system, without refitting. They do **not** establish generalization to arbitrary datasets, model scales or deployment environments. Evaluation on official CIFAR-C benchmarks and modern public checkpoints is not included.

## Further reading

See the [full case study](https://angelia-one-beta.vercel.app/projects/shift-algebra) for the pipeline, held-out protocol, interpretation and limitations.
