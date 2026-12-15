# One Spreadsheet Formula That Saves an Hour

[![make.fun](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![rank](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/fulede9394/makefun-query-rollup/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![reward](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/fulede9394/makefun-query-rollup/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)

`main.ts` writes the entry text to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, falling back to `/output`).

The entry is a Google Sheets `QUERY` rollup: one formula that groups a
category/amount table, sums each category, and spills a ranked summary
that refreshes itself when fresh rows are pasted — replacing hand-added
subtotals or a rebuilt pivot. It carries the four required parts: the
copy-paste formula, a tiny example table with the exact result it
returns, a when-to-use line, and an error checklist (header row in
range, text-stored amounts, blank categories, spelling variants, and
the `#REF!` spill-area trap). The example totals were verified by
computing the grouping independently in code.

Run: `node main.ts`
