# Azeroth Daily

A micro dose of Warcraft lore every day, written for newcomers and told in the order events happened.

## Writing a dose

Each dose is a Markdown file in `lore/`, numbered in reading order. Copy an existing file and keep its shape:

```md
# Title

> Era: Rebuilding · Where: Westfall

Story paragraphs.

## Why it matters

## Remember

## Key names

- **Name**: Short definition.
```

The era must match one of the eras listed in `build.mjs`.

## Build

```sh
npm install
npm test
```

`npm test` lints every Markdown file with [`hallmark`](https://github.com/vweevers/hallmark) and builds `dist/index.html`, a single self-contained page.
