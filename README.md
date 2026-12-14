# The Honest Excuse

[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/TejashPrakash/honest-excuse-1214/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/TejashPrakash/honest-excuse-1214/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

A small program that prints one line: the honest excuse you give your boss
for missing a deadline.

> Honest update: I said 'nearly done' at standup, finished at 6pm, then spent four hours rewriting the same two paragraphs, picturing you reading them — technically a second review, not a delay.

## Run

Node 22.18 or later, no dependencies, no network:

```sh
node main.ts          # prints the line, and nothing else
node main.ts --json   # prints {"line": "..."}
node main.ts --test   # offline self-test (prints "ok")
```

The line is also written as UTF-8 text to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` when that variable is set, otherwise to
`/output/entry.txt` (the directory is created if it does not exist) —
that file is what the judge reads. The `--test` mode checks this
writing in a temporary folder and needs no network.

## Why this line

`CANDIDATES.md` lists the five candidates considered. The chosen one wins on
the order that matters:

1. **A boss might accept it.** Nothing is blamed on a tool, another team, or a
   fake emergency. The lateness is reframed as care — the work received a
   second review — which is a spin a boss can pass upward.
2. **It is funny as a flat confession.** Picturing the boss reading two
   paragraphs for four hours admits the vanity underneath the diligence.
3. **It sounds honest.** Standup, 6pm, four hours, the same two paragraphs:
   small, specific details of a thing that could really have happened.
4. **The week is recognisable.** Saying "nearly done" at standup and then
   quietly un-finishing the work is a working week most people have lived,
   and the line leaves that recognition to the reader.
5. **It lands in one breath.** The clause after the em dash — "technically a
   second review, not a delay" — is the punchline, and it needs no second
   sentence.

The runners-up each keep only part of that: the clean draft has no
recognisable week, "embarrassed in advance" has the best opening but a flat
ending, the late-Slack version drifts toward blame, and the conscience
version trades true details for a metaphor.
