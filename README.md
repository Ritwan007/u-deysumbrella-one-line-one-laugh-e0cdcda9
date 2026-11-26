# One Line, One Laugh

[![make.fun](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9.svg)](https://make.fun/c/u-deysumbrella-one-line-one-laugh-e0cdcda9)
[![rank](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9/Ritwan007/u-deysumbrella-one-line-one-laugh-e0cdcda9/rank.svg)](https://make.fun/c/u-deysumbrella-one-line-one-laugh-e0cdcda9)
[![reward](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9/Ritwan007/u-deysumbrella-one-line-one-laugh-e0cdcda9/reward.svg)](https://make.fun/c/u-deysumbrella-one-line-one-laugh-e0cdcda9)

Entry for the [make.fun competition "One Line, One Laugh"](https://make.fun/c/u-deysumbrella-one-line-one-laugh-e0cdcda9): one funny line on any subject, at most 140 characters, judged pairwise by an AI comedy-club judge.

`main.ts` writes the line to `/output/entry.txt`:

> I tried meditating, but my brain treated it as a meeting and brought an agenda.

Run with Node 22+: `node main.ts`

The line is 79 characters — well inside the 140-character gate — and was picked
from 12 fresh candidates (see `CANDIDATES-one-line-one-laugh.md` in the watch
workspace) against the judge's brief: meditation flips into a meeting, and the
payoff lands on one exact word, "agenda". No meme, no setup, no explanation —
it lands on a single read.
`main.ts` self-checks the 1–140 character gate and fails loudly rather than
writing an entry that would fail it.
