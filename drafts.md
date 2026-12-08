# Drafts — The Daily Solana Research Formula

Gate: UTF-8 text, 1–600 characters, not only whitespace.
Judge (quantitative researcher, head-to-head): 1) ordered practical workflow,
2) named data sources/models/tools and what each contributes, 3) daily loop in
order (when, checks, trigger signals, afterwards), 4) alerting design
(thresholds, routing, suppression), 5) real-world behaviour (rate limits,
cost, missing data, retries, fail safely and loudly). Surviving a week of
real Solana data beats sounding impressive.

## Candidate A — rules-first desk (692 chars, over gate, trimmed later)
06:00 UTC daily + 15-min scans. 1) Ingest: Helius RPC/webhooks (whales, programs), Pyth SOL/USD, Birdeye/Jupiter (DEX vol, liquidity, routes), DefiLlama TVL, X via API; store raw in Postgres. 2) Python/pandas scores each token: price z>2 (30d), vol +80% vs 7d median, whale >$250k, liquidity -20%/1h. LLM (Claude Haiku) only summarises top 5 with source links; rules, not LLM, trigger. 3) Alert if ≥2 independent signals agree or z>3: P1 Telegram, P2 07:00 Slack digest; dedupe hash(token+signal) 6h, max 5/day, quiet day logs 'no signal'. 4) Retries 3x backoff, cache last-good; stale>15m = data alert, never trade alert; <$0.50/day LLM cap. Fri: grade alerts vs 24h move, retune thresholds.

## Candidate B — LLM-heavy narrative desk (601 chars, over gate)
Daily Solana desk: every morning an AI agent reads DexScreener, Twitter, CoinGecko and Solana explorer data, asks a large language model to find bullish and bearish narratives, ranks tokens by momentum and sentiment, and posts a research brief to Discord. Intraday it watches for large buys, volume spikes and influencer mentions and alerts the team when something looks important. It avoids spam by only sending strong alerts and summarising weak ones. If an API fails it retries later and notes the gap in the brief, keeping costs low by summarising only the most relevant posts and tokens each day.

Weakness vs judge: no numeric thresholds, LLM decides importance (a quant desk
cannot audit that), "strong alerts" is undefined, no suppression key/window,
no stale-data rule. Loses on criteria 3–5 to any concrete formula.

## Candidate C — quant feature-score desk (676 chars, over gate)
00:00 UTC snapshot, 06:30 brief, hourly rescan. Sources: Solana RPC + Helius (blocks, wallets), Pyth/Binance (SOL perp funding, OI), Jupiter/Birdeye (swaps, pools), LunarCrush (social). Features in DuckDB: 1h/24h return z-score, realised vol, depth ±2%, funding, whale netflow, new-pool age. Signal = weighted score ≥70 AND liquidity >$100k AND no mint/freeze authority risk. GPT-5-mini drafts 3-line rationale citing numbers; human approves P1. Alerts: Telegram P1 instant, email digest 07:00; same token suppressed 4h unless score +15. Missing feed → mark N/A, score renormalised, banner in brief; 429s queued with jitter; weekly precision audit kills signals <40% hit rate.

Strong on 2/4/5, but the weighted score hides which signals fire, and a human
gate on P1 slows a 15-minute market. Its mint/freeze veto, 429 queue and
<40% precision kill-rule are worth stealing.

## Candidate D — minimal loop (403 chars)
Run at 07:00 UTC: fetch SOL price, top movers, whale transfers and trending tokens from Birdeye and Helius, score them by volume, price change and wallet activity, ask an LLM to explain the top three, and send one Telegram brief. Alert intraday only on 10% moves or $100k whale buys. Dedupe by token for 12 hours. Log every run, retry failed calls twice, and if data is stale say so instead of guessing.

Clean but thin: only two sources, no funding/liquidity signals, no routing
tiers, no cost cap, no self-grading. Would lose head-to-head on 2, 4 and 5.

## Chosen: A trimmed + C's veto/429/precision rules
A wins criterion 1 (numbered ingest→score→alert→harden loop), names every
source's contribution (2), fixes times and a 2-signal confirmation rule so a
quiet Sunday produces "no signal" instead of noise (3), routes P1/P2 with a
dedupe key, window and daily cap (4). From C it takes the mint/freeze-authority
and <$100k-liquidity veto (Solana-specific rug guard), the 429 queue with
jitter, and the Friday precision audit that retires weak signals (5). The
LLM is deliberately demoted to summariser with links — deterministic rules
trigger alerts, which is the choice a quant desk can put in production
without rework.

## Revision (after first test run)
v1 (599 chars) used a Unicode arrow and "Retry x3 backoff" without naming the
429 case, and "Haiku" without the model family. Revised to pure ASCII
(595 chars): explicit "429 queue+jitter", "Claude Haiku", "X sentiment to
Postgres", and the stale-data rule kept as its own clause. Same thresholds,
same loop; clearer failure handling for criterion 5 and no byte/character
ambiguity at the 600-char gate.
