# ConstructionPuzzle-web

The public companion for **Construction Puzzle**, a proposed Lang Systems Arcade construction and rescue game.

**Status — 20 December 2026:** preliminary design and implementation contracts. A playable browser build has not been added or deployed. The name is a working title.

## The proposed experience

Build and strengthen crossings while a small caravan travels toward shelter ahead of rising water. Reclaim cleared structures to keep building ahead, and use different traveller loads to solve mechanical puzzles.

The first playable is planned as four compact rooms: a simple crossing, a heavier load, two gaps sharing one construction kit, and a load-operated platform with a latch.

## Project documents

- [Public project brief](docs/PROJECT_BRIEF.md)
- [Interaction and art direction](docs/UX_AND_ART_DIRECTION.md)
- [Acceptance criteria](docs/ACCEPTANCE_CRITERIA.md)
- [Browser release contract](docs/RELEASE_CONTRACT.md)
- [Codex companion handoff](docs/CODEX_HANDOFF.md)

## Repository role

This repository holds public project requirements and the eventual approved browser distribution. Authored application source, development tests, working assets and build tooling are maintained in the private companion. A released browser build must run without access to that repository or any private service.

The proposed distribution directory is `site/`; it does not exist yet. There is currently no install, build, test or deployment command to run here. Runtime and publication evidence will be recorded when implementation produces a candidate.
