# The Most Honest Warning Label for Humans

[![bounty](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/Nghyuu/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/Nghyuu/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

Entry for the make.fun bounty "The Most Honest Warning Label for Humans"
(`u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6`, program/v1).

## The label

> WARNING: Nods along to everything, then asks a question answered two minutes ago.

A fresh angle on the universally recognised human habit of nodding along
without actually listening — then asking the very question that was just
answered. Witty, honest, and painfully accurate.

## How it works

`main.ts` (Node stdlib only) writes exactly that one line — no trailing
newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt`. It writes nowhere else and
refuses to run if `MAKEFUN_OUTPUT_DIR` is unset.
