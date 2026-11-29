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

## Go deeper

- **Play**: The Culling of Stratholme, a dungeon in Wrath of the Lich King.
- **Read**: Arthas: Rise of the Lich King, a novel by Christie Golden.
```

The era must match one of the eras listed in `build.mjs`. Go deeper is optional: one to three lines (Play, Read, Watch, in that order) pointing to where the story can be seen in the games, novels, comics or cinematics. Only cite titles you are sure of.

## Writing a tale

Tales are side stories about the people, villains, quests and legendary objects of each era. Each is a Markdown file in `tales/`, with the same shape as a dose plus a `Who` line:

```md
# Title

> Era: The Third War · Where: Andorhal · Who: Uther the Lightbringer
```

A tale must end within its era, so it never spoils a later dose. Tales unlock in file order, so add new ones with the next free number and never renumber or rename existing files: that would change which tales readers already have unlocked. Tales unlock at most one a day, and only once the reader has reached that era; after the last dose they carry on one a day until every tale is told.

## Loremaster

Each story ends with an Ask the loremaster box. It calls [OpenRouter](https://openrouter.ai) straight from the browser with the reader's own API key, which is stored only in that browser's local storage and sent only to openrouter.ai. The prompt includes the reader's progress, the current page and the names they have met, and tells the model to answer anything, putting whatever lies past the furthest era they have reached inside spoiler blocks that the page hides behind a tap-to-reveal warning. With no key saved, the box just offers setup.

## Build

```sh
npm install
npm test
```

`npm test` lints every Markdown file with [`hallmark`](https://github.com/vweevers/hallmark) and builds `dist/index.html`, a single self-contained page.
