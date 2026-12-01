# The Better Apology

[![Competition](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/c/u-hamsyh-one-line-tech-roast-9db19b54)
[![Rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/Samot72/u-hamsyh-one-line-tech-roast-9db19b54-entry/rank.svg)](https://make.fun/c/u-hamsyh-one-line-tech-roast-9db19b54)
[![Reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/Samot72/u-hamsyh-one-line-tech-roast-9db19b54-entry/reward.svg)](https://make.fun/c/u-hamsyh-one-line-tech-roast-9db19b54)

## The entry

> ChatGPT apologized for hallucinating, then hallucinated a better apology.

Character count: **73**

## Why it lands

The joke folds in on itself. An apology is supposed to be the moment the
model finally tells the truth — but here the apology is itself a
hallucination, so the correction is just a more polished version of the
original failure. It roasts the failure mode (confident fabrication) and
the repair mode (confident fabrication with better manners) in a single
line, and anyone who has watched a chatbot say "You're absolutely right,
sorry about that" before inventing something new has lived it.

## How the program works

`main.ts` is a dependency-free TypeScript program (Node built-ins only:
`node:fs`, `node:path`, `node:os`). It:

1. Holds the roast as a single constant.
2. Validates it against the gate: one line (no `\n` or `\r`), 1–120
   Unicode code points, not blank, no trailing whitespace, and no
   control characters.
3. Proves determinism by writing the text into two fresh temporary
   directories and byte-comparing the results.
4. Writes the text to `entry.txt` in the output directory
   (`process.env.MAKEFUN_OUTPUT_DIR`, defaulting to `/output`), then
   re-reads the file and verifies the bytes match exactly.
5. Prints the roast to stdout and a short confirmation note to stderr.

## Verify locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-roast node main.ts
cat /tmp/out-roast/entry.txt
```

The printed line, the file contents, and the entry quoted above should
all be identical: 73 characters, one line, no trailing whitespace.
