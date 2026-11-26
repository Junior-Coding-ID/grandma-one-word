# One Word From Grandma

[![make.fun](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16.svg)](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16)
[![rank](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/Junior-Coding-ID/grandma-one-word/rank.svg)](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16)
[![reward](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/Junior-Coding-ID/grandma-one-word/reward.svg)](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16)

One word a grandma would text about AI: **UNSUBSCRIBE** — the warm, baffled,
one-tap escape hatch she actually reaches for when the robot keeps talking.

## How it works

`main.ts` (Node 22, TypeScript run as-is) writes exactly one word to
`$MAKEFUN_OUTPUT_DIR/entry.txt` — `UNSUBSCRIBE`, 11 characters, all caps,
no trailing newline. It self-checks the gate first (1–30 characters, one
word, no whitespace) and fails loudly instead of writing an invalid entry.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt  # UNSUBSCRIBE
```

## Bounty

[One Word From Grandma on make.fun](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16)
