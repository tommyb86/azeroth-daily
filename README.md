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

## Writing a tale

Tales are side stories about the people, villains, quests and legendary objects of each era. Each is a Markdown file in `tales/`, numbered in era order, with the same shape as a dose plus a `Who` line:

```md
# Title

> Era: The Third War · Where: Andorhal · Who: Uther the Lightbringer
```

A tale must end within its era, so it never spoils a later dose. Tales unlock at most one a day, and only once the reader has reached that era; after the last dose they carry on one a day until every tale is told.

## Build

```sh
npm install
npm test
```

`npm test` lints every Markdown file with [`hallmark`](https://github.com/vweevers/hallmark) and builds `dist/index.html`, a single self-contained page.
