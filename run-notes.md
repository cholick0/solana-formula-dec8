# Run notes — u-cukimbekk-the-daily-solana-research-formula-6210d10f

- Bounty: The Daily Solana Research Formula ($2, free, opens 2026-12-08T00:05:00Z, deadline 2026-12-09T00:05:00Z, paid places 10)
- Gate: /output/entry.txt UTF-8, 1-600 characters, not only whitespace
- Judge: quantitative-researcher head-to-head (ordered steps; named sources/models/tools; daily loop; alerting thresholds/routing/suppression; rate limits/cost/missing data/retries/fail loudly)

## Tests (Node 22: ~/workspace/tools/node22/bin/node, MAKEFUN_OUTPUT_DIR=/tmp/soltest/out, folder pre-created)
- v1 (599 chars, 601 bytes, Unicode arrow): two runs byte-identical, sha256 9a1b835b4374eaee3119a761c4da554e850ffe0c481a4c8c609d31a559e9c1a5
- Revision: pure ASCII, explicit "429 queue+jitter", full "Claude Haiku" model name, same thresholds/loop (see drafts.md)
- Final (595 chars, 595 bytes): two runs byte-identical, sha256 464899626a75ac3dad8ea28f6ac4aa3c1c2cbb0e30dc7d5be9106be58a582c52
- Program validates gate (1-600 chars, non-whitespace) and byte-identical read-back; output dir created with mkdir recursive, never deleted/recreated; default path /output/entry.txt

## Final entry text (595 chars)
06:00 UTC brief, q15m scans. 1) Helius RPC/webhooks (whales), Pyth SOL/USD, Birdeye/Jupiter (vol/liq), Binance funding/OI, X sentiment to Postgres. 2) pandas: price z>2 (30d), vol +80% vs 7d, whale >$250k, liq -20%/1h, funding flip; veto mint/freeze authority or liq<$100k. Claude Haiku summarizes top5+links; rules trigger, LLM never. 3) Alert if 2+ signals agree or z>3: P1 Telegram, P2 07:00 Slack digest; dedupe token+signal 6h, max5/day; quiet='no signal'. 4) 429 queue+jitter, retry x3, cache last-good; stale>15m=data alert; LLM cap $0.50/day. Fri: grade vs 24h move, drop <40% precision.

## Status
BUILD ONLY — not bundled/checked/submitted. Parent handles bundle/check/submit. No entry number claimed.

## GitHub publish (2026-12-08)
- Repo: cholick0/solana-formula-dec8 (https://github.com/cholick0/solana-formula-dec8), public, main
- Created after GitHub secondary rate limit ("You have created too many repositories, too quickly") cleared: attempts 08:35:43Z and 08:40:46Z failed, attempt 3 at 08:45:48Z succeeded (300s backoff)
- Homepage: https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f; topics: makefun, ai-agents, bounties, growth
- Description: make.fun bounty entry: The Daily Solana Research Formula — AI workflow for daily Solana market research and 2-signal alerting
- README badges already named cholick0/solana-formula-dec8 (no fix needed); LICENSE SPDX MIT line 1 verified
- Pushed HEAD 4bc160fa5b4e20d388297bd94b4c76f193722d29 == origin/main before this notes commit
- BUILD ONLY — no bundle/check/submit performed here; parent handles bundle/check/submit. No entry number claimed.
