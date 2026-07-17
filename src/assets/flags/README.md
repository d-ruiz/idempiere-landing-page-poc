# Country flags

Circular flag icons, vendored from [circle-flags](https://github.com/HatScripts/circle-flags)
(MIT, see `LICENSE.md`). Fetched from the `gh-pages` branch on 2026-07-17.

Files are named by ISO 3166-1 alpha-2 code. Only the codes actually used by
`src/data/trustProof.ts` are vendored, not the full set.

These are composed for a circle rather than cropped into one, which is why they
are here instead of emoji flags: a centre-crop of an emoji flag mangles vertical
tricolours (France reads as a white sliver) and emoji flags do not render at all
on Windows.

Each file masks itself with a `<mask id="a">`, and that id is identical across
every file. They must be rendered as `<img src>`, one document each, and never
inlined side by side into the page, where the ids would collide.
