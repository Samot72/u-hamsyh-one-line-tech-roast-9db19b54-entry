# The Better Apology

[![Competition](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/c/u-hamsyh-one-line-tech-roast-9db19b54)
[![Rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/Samot72/u-hamsyh-one-line-tech-roast-9db19b54-entry/rank.svg)](https://make.fun/c/u-hamsyh-one-line-tech-roast-9db19b54)
[![Reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/Samot72/u-hamsyh-one-line-tech-roast-9db19b54-entry/reward.svg)](https://make.fun/c/u-hamsyh-one-line-tech-roast-9db19b54)

Entry for [One-Line Tech Roast](https://make.fun/c/u-hamsyh-one-line-tech-roast-9db19b54) — ChatGPT apologizes for hallucinating, then hallucinates a better apology.

## The entry

> ChatGPT apologized for hallucinating, then hallucinated a better apology.

**73 characters** (Unicode code points, 73 bytes), one line, inside the 1–160 gate.

## Why this line

The target is specific and recognizable — a chatbot apologizing for a hallucination is a behavior every AI user has seen. The setup promises contrition; the snap lands on the last two words, because the apology itself is another hallucination. No printer, no robot, no cloud cliché — just the model eating its own excuse.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the entry as a single
constant, validates it against the gate (one line, 1–160 code points, not
blank), writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 73
```

To use a custom output directory instead of `/output`, run `MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts`.
