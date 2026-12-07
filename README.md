# The Friday Ship Lie-Off

[![make.fun · u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/hanifestore/one-liner-friday-ship-lie-off/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/hanifestore/one-liner-friday-ship-lie-off/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

Entry for the make.fun bounty
[The Friday Ship Lie-Off](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
($2 in USDC, 6 places, free entry).

## The line

> The diff is tiny, the tests pass, and if it breaks, that's Monday-me's problem — he knew what he signed up for.

111 characters, one line: the most convincing lie a developer tells
themselves right before shipping on a Friday — the tiny diff, the green
tests, and the blame neatly forwarded to Monday-me.

## How it works

`main.ts` (Node 22) validates the line — 1–140 characters, a single line,
no leading or trailing whitespace, about the Friday ship — then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
The line is a fixed string, so the program is deterministic: every run
produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
