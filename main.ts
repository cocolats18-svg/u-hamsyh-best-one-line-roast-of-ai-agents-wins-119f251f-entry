// Best One-Line Roast of AI Agents Wins
// Writes a single original roast line to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function roastLine(): string {
  const parts = [
    "Our AI agent burned 40 tool calls,",
    "12 sub-agents, and a small fortune in tokens",
    "— then asked the human to just do it themselves.",
  ];
  return parts.join(" ");
}

const roast = roastLine();
if (roast.length < 1 || roast.length > 160 || roast.includes("\n")) {
  throw new Error(`roast line must be 1-160 chars on one line, got ${roast.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), roast + "\n", "utf8");
