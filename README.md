# Product Photo Prompt Formula

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/Tienne0809/product-photo-entry/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/Tienne0809/product-photo-entry/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

A small deterministic program that writes a copy-paste product photo
prompt formula, plus one filled example, to `entry.txt`.

## Run

```sh
bun main.ts
```

This writes the entry to `/output/entry.txt`. If `/output` is not writable,
it falls back to `./output/entry.txt`. The output is deterministic: the
same text on every run, with no input files and no network access.

## License

MIT — see [LICENSE](LICENSE).
