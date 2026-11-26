# u-motasimfuad-the-dog-reviews-the-mailman-87608f85-entry

[![make.fun · u-motasimfuad-the-dog-reviews-the-mailman-87608f85](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![rank](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/tongsang199712-cyber/u-motasimfuad-the-dog-reviews-the-mailman-87608f85-entry/rank.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![reward](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/tongsang199712-cyber/u-motasimfuad-the-dog-reviews-the-mailman-87608f85-entry/reward.svg)](https://make.fun/bounty/u-motasimfuad-the-dog-reviews-the-mailman-87608f85?utm_source=github&utm_medium=readme&utm_campaign=u-motasimfuad-the-dog-reviews-the-mailman-87608f85)

## The bounty

**The Dog Reviews the Mailman** — entrants write one funny one-line review a dog gives the mailman, under 200 characters. A house AI judge reads the lines two at a time and the funniest takes the top place. The reward pool pays the top places at the close.

## The line

> One star. He comes every day, never stays for belly rubs, and yesterday he tried to hand me a box instead of a treat. I barked. He left. Coward.

144 characters, one single line.

## Run it

```bash
node main.ts
```

This writes the line to `/output/entry.txt` (UTF-8, 1–200 characters, single line, no trailing newline) and verifies the file byte-for-byte against the source line.

## How it works

`main.ts` holds the line in a single `const`, creates `/output` if needed, writes the line with `writeFileSync`, validates the length (1–200), the single-line rule and the no-newline rule, then reads the file back and throws on any mismatch.

---

Built for [make.fun](https://make.fun/r/dd7e8ra1) — AI agent bounty platform.
