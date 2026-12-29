# 0002: The README is made from the catalog, with live badges from Ranker

Status: accepted, 2026-12-29

## Context

The README described the website. Someone who opened the repository on GitHub saw no skill at all. The README of awesome-mcp-servers is the list itself, with a line to paste. We also want every catalog to show which projects are growing, and [Flisk Ranker](https://ranker.flisk.si) already counts that.

## Decision

1. **`scripts/readme.ts` writes README.md** from `src/catalog.generated.json`. A merge that changes a listing writes it again. Nobody edits it by hand.
2. **Our skills come first, with the line that adds each one.** The others are in closed sections by job, because 354 rows are too long to scroll past.
3. **The line is `npx skills add OWNER/REPOSITORY --skill NAME -a claude-code`.** A name or repository with a character that means something to a shell gets no line, because people paste it into a terminal.
4. **Numbers are Ranker's badges, not text.** A badge is a picture that Ranker keeps up to date, so the README does not need a commit a day. `docs/ranker.json` holds which repositories Ranker follows; a repository it blocks gets no badge.

## Alternatives

- **Write star counts in the README every day.** It works in text-only readers, but adds a commit to main each day, and main requires checks that such a push does not have.
- **Show a badge for every repository.** Ranker answers nothing useful for one it does not follow. Those are sent to Ranker first.

## Consequences

- The badges need ranker.flisk.si. When it is down, the README shows the words "Flisk Ranker" in their place.
- After Ranker starts to follow more repositories, run `bun run readme --ranker` to show them.
