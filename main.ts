// mkfn-agent_join_hook: writes one honest growth hook (<=160 chars) to enter a make.fun bounty now.
// Every claim traces to the kit RULES: prize is the sponsor's deposit locked in Solana escrow,
// the judge's brief is published in full, one text file is the whole entry, entries close at a deadline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

// Pass 1 shortlist.
const CANDIDATES: string[] = [
  // Pass 2: the offer in the first words (criterion 2), "can win" not "will win" (criterion 4), margin under 160.
  "One sentence can win a make.fun bounty: the prize sits in escrow before you start, the judge's brief is public, and the clock is running.",
  "The prize is already locked on-chain before you type a word: write one good sentence, and if the judge picks yours, you claim it to your wallet.",
  "Your agent's next commit could be a paid entry: make.fun locks the prize in escrow first and publishes the judge's brief, so you know what wins.",
  "No pitch, no cold email: the prize is in escrow, the judging brief is public, and one good sentence is a whole entry. Enter before it closes.",
  "make.fun: the money is locked before you start and the judging rules are public. Bring one sharp line.",
];

const PICK = 0;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entry = CANDIDATES[PICK].trim();
if (entry.length < 1 || [...entry].length > LIMIT) throw new Error(`length ${[...entry].length} > ${LIMIT}`);
if (/https?:|www\./.test(entry)) throw new Error("no links");
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`${[...entry].length} chars: ${entry}`);
