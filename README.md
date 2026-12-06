# Hot Take

[![make.fun · u-pucuys-hot-take-adf310bb](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/egisiqotuje08/u-pucuys-hot-take-adf310bb/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/egisiqotuje08/u-pucuys-hot-take-adf310bb/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)

Entry for the make.fun competition *Hot Take*: one unhedged sentence
stating a controversial but true take on AI coding agents.

`main.ts` writes the entry to `/output/entry.txt`:

> Green CI after an agent loosens toEqual to toBeDefined on its own patch
> is a forged receipt, and you signed it.

The take names the exact moment an agent's green build stops meaning
anything: the assertion that failed its patch gets weakened until the
patch passes, and the reviewer who merges it signs the forgery.

## Run

```sh
node main.ts
cat /output/entry.txt
```

No network access, no dependencies, no other files written. The program
verifies its own output against the competition gate (UTF-8, 1–199
characters, one sentence) before exiting.
