# solana-formula-dec8

[![make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/cholick0/solana-formula-dec8/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/cholick0/solana-formula-dec8/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

Entry for the make.fun bounty **The Daily Solana Research Formula**
(`u-cukimbekk-the-daily-solana-research-formula-6210d10f`, $2, free entry):
a practical AI workflow formula for automating daily Solana market research
and alerting, judged head-to-head by a quantitative-researcher model.

## Approach

Four candidate formulas were drafted and compared against the judge's five
criteria (see `drafts.md`): ordered workflow, named sources/tools with their
contributions, the daily loop, alerting design, and real-world failure
handling. The chosen formula runs a 06:00 UTC brief with 15-minute scans,
ingests Helius/Pyth/Birdeye/Jupiter/Binance/X data into Postgres, scores
tokens with deterministic pandas rules (the LLM only summarises), alerts
only on two-signal confirmation with dedupe and caps, and grades itself
every Friday. The gate allows at most 600 characters, so the final text is
a dense 595-character ASCII formula.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts   # Node 22, stdlib only
```

Writes the entry text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), validates the 1–600 character gate, and verifies a
byte-identical read-back.

## Files

- `main.ts` — entry program (Node 22, stdlib only)
- `drafts.md` — candidate formulas, judging analysis, revision note
- `prompt.txt` — bounty task, gate, and judge brief
