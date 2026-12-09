# Your Cat's One-Line Review of Your Life

A program that writes one line — the review a cat would write about its human's life choices — to `entry.txt`.

[![Competition](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![Rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/ovokai/cat-review-life-20261209/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![Reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/ovokai/cat-review-life-20261209/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

## The line

> Two stars. My human works all day to afford the warm laptop I sleep on, then has the nerve to complain I never let him use it.

## How it works

`main.ts` (Node standard library only, no dependencies) writes the line to `<output dir>/entry.txt`, where the output directory comes from `MAKEFUN_OUTPUT_DIR` with a local `./output` fallback. It checks the line is 1–199 characters before writing, clears only the contents of the output directory (never the directory itself), and sets the output file readable (`0644`), so the grader's two runs produce byte-identical output.
