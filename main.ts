// The Daily Solana Research Formula — make.fun entry
// Writes one text (1-600 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after v1 test: pure ASCII (no byte/char ambiguity at the gate),
// explicit 429 handling for the rate-limit criterion, full model name.
const ENTRY =
  "06:00 UTC brief, q15m scans. 1) Helius RPC/webhooks (whales), Pyth SOL/USD, Birdeye/Jupiter (vol/liq), Binance funding/OI, X sentiment to Postgres. 2) pandas: price z>2 (30d), vol +80% vs 7d, whale >$250k, liq -20%/1h, funding flip; veto mint/freeze authority or liq<$100k. Claude Haiku summarizes top5+links; rules trigger, LLM never. 3) Alert if 2+ signals agree or z>3: P1 Telegram, P2 07:00 Slack digest; dedupe token+signal 6h, max5/day; quiet='no signal'. 4) 429 queue+jitter, retry x3, cache last-good; stale>15m=data alert; LLM cap $0.50/day. Fri: grade vs 24h move, drop <40% precision.";

// Gate: UTF-8 text of 1..600 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 600) throw new Error(`gate: ${chars} chars`);
if (!ENTRY.trim()) throw new Error("gate: whitespace only");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true }); // never delete/recreate the folder
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY, "utf8");

// Read-back must be byte-identical.
const back = readFileSync(outFile);
if (!back.equals(Buffer.from(ENTRY, "utf8"))) throw new Error("read-back mismatch");
console.log(`wrote ${outFile} (${chars} chars, ${back.length} bytes)`);
