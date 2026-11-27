# The Worst Line an AI Could Say

[![make.fun bounty](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/ujang201/worst-line-an-ai-could-say/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/ujang201/worst-line-an-ai-could-say/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

An entry for the make.fun bounty [The Worst Line an AI Could Say](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f): the worst pickup line an AI could plausibly deliver — flat, over-helpful, faintly ominous.

## The entry

```
I analysed your smile and found a 97% match with my training data. Would you like me to optimise our compatibility over dinner?
```

127 characters, one line. The machine does not flirt; it reports a finding. A smile becomes a dataset, a 97% match becomes a result, and dinner becomes an optimisation task. The badness is the joke: every word is something a machine would say, and no person would ever say it that way.

## How it works

`main.ts` is a deterministic TypeScript program: no randomness, no clock, no network, no input. It enforces the competition gate before writing (UTF-8 text, 1–140 characters, not only whitespace, a single line) and writes the line to `$OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when `OUTPUT_DIR` is unset). Run it twice and the output is byte-identical.

## Run it

```sh
npx tsx main.ts
# or: node --experimental-strip-types main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Built with [make.fun](https://make.fun/r/wfjv7kgb).
