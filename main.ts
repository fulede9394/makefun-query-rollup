import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMITS = { minChars: 1, maxChars: 1000 } as const;

const ENTRY = [
  "The one-formula category rollup (Google Sheets)",
  "",
  "Paste in D1; it spills a ranked summary of A2:B:",
  '=QUERY(A2:B,"select A,sum(B) group by A order by sum(B) desc label A \'Category\',sum(B) \'Total\'",0)',
  "",
  "Example — A2:B input:",
  "Category | Amount",
  "Travel   | 120",
  "Meals    | 45",
  "Travel   | 80",
  "Meals    | 55",
  "Software | 30",
  "Result spilled from D1:",
  "Category | Total",
  "Travel   | 200",
  "Meals    | 100",
  "Software | 30",
  "",
  "When: any time you would hand-add subtotals or rebuild a pivot after pasting fresh rows — this updates itself.",
  "",
  "Error checklist:",
  "- Range starts at A2, so the header is not summed as data; widen A2:B if columns move.",
  "- Amounts stored as text are ignored by sum(B): reformat as numbers or wrap the source in VALUE.",
  "- Blank category cells form their own empty group; fill or filter them before trusting the ranking.",
  "- 'Travel ' and 'Travel' are different groups — trim stray spaces and fix spelling variants first.",
  "- Leave D1:F clear: anything in the spill area gives #REF! instead of the table.",
].join("\n") + "\n";

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is blank");
  if (text.length < LIMITS.minChars || text.length > LIMITS.maxChars) {
    throw new Error(`entry length ${text.length} outside ${LIMITS.minChars}-${LIMITS.maxChars}`);
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  // The cap counts characters, so the length check above runs on the
  // decoded string, never on its UTF-8 byte count.
}

main();
