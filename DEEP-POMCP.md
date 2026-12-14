# Deep-POMCP

**Real-time neural belief-space planning for decentralized multi-agent pursuit–evasion**

[Full research case study](https://angelia-one-beta.vercel.app/projects/deep-pomcp) · [Capstone report](https://github.com/angeliaaju/portfolio/blob/main/public/Deep-POMCP.pdf)

## Research problem

Cooperative pursuit–evasion in cluttered environments requires agents to reason over partially observable states while obstacles interrupt line-of-sight. The capstone studies multimodal uncertainty, planning latency, adversarial deception and coordination failures in continuous non-holonomic environments.

This is **one continuous, two-semester B.Tech capstone** developed in two phases—not two separate projects.

## Development

**Phase I — Asynchronous TDM Heuristic POMCP**

The initial continuous 2D environment used a 200-particle Sequential Monte Carlo belief filter, Time-Division Multiplexing to decouple joint planning, dispersion-triggered K-Means partitioning of multimodal particle clouds, soft obstacle penalties and ε-greedy alignment rollouts. Static-maze capture improved from 42% to 90%. The phase also exposed high planning latency, symmetric deadlocks and difficulty against deceptive feints and barricaded switch-door scenarios.

**Phase II — IS-CD-ET-DAG-Deep-POMCP**

The integrated framework combines:

- A tri-stream PointNet policy–value architecture for occupancy, relative kinematics and unordered particle beliefs.
- Latent Belief-Graph DAG-MCTS with PUCT-style search.
- Periodic Event-Triggered Control (PETC).
- Bimodal counter-deception using negative visual evidence.
- Semi-Markov Decision Process (SMDP) causal switch discovery.
- MuJoCo 3-DOF non-holonomic unicycle physics and ROS 2 Humble integration.

## Selected reported results

| Evaluation | Reported result |
|---|---:|
| Continuous MuJoCo 3-DOF capture rate | 40% → 70% across four map topologies |
| Planning latency | 189.12 ms → 0.48 ms |
| Belief-state hashing | 18.6× faster than 200-particle Sinkhorn OT |
| Capture on 20 unseen procedural maps | 100% |
| Spatial KL divergence vs. unimodal Gaussian approximation | 0.1014 → 0.0541 nats |

The 20-map evaluation also reports 0.30 wall hits per episode, compared with 8.00 for Vanilla POMCP.

## Scope and interpretation

The capstone report describes simulation evaluations under distinct protocols; results from the 20-map, long-run, adversarial, causal and coordination evaluations should not be conflated. ROS 2 and target-hardware work is described as an integration design, not evidence of physical-robot deployment.

**Research setting:** Department of Electronics and Communication Engineering, NIT Calicut (2025–2026). Advisor: Dr. Anup Aprem. Team: Angelia Aju Mathai, Milan V Raj and Naithen Sam.

## Further reading

See the [full case study](https://angelia-one-beta.vercel.app/projects/deep-pomcp) and the linked capstone report for architecture, evaluation protocols and detailed results.
