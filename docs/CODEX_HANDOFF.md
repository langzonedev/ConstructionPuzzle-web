# Codex companion handoff

This is the original planning handoff. For the current candidate, see [the game and release notes](../README.md).

The primary implementation task belongs in the private `ConstructionPuzzle` authoring repository. Start with its `AGENTS.md` and `docs/CODEX_HANDOFF.md`. This repository supplies the public brief, interaction/art requirements, acceptance contract and browser distribution boundary.

## First milestone to support

Four compact rooms demonstrating a crossing, reinforcement for a heavier traveller, reuse of a limited kit across two gaps, and a prepared load-operated platform with a latch. Use three autonomous travellers, two visible weight classes, one rising-water hazard and a consistent side-on illustrated setting.

Placed parts begin with decks and braces. Travellers wait at obvious gaps. Standard play requires live construction; Relaxed assistance allows pause-to-build with the same campaign access. The whole party must reach shelter.

## Read these public contracts

1. [Project brief](PROJECT_BRIEF.md).
2. [Interaction and art direction](UX_AND_ART_DIRECTION.md).
3. [Acceptance criteria](ACCEPTANCE_CRITERIA.md).
4. [Release contract](RELEASE_CONTRACT.md).

Record the exact revision used by the authoring task. Changes to shared behaviour should update these contracts deliberately rather than leave source and public requirements describing different games.

## Deliverable boundary

The current repository task prepares the project. The implementation task should produce a reviewable candidate and actual validation evidence. Add only selected runtime output to the proposed `site/` distribution directory when appropriate; do not mirror private authoring files.

Publishing to the live arcade or enabling production hosting follows a separate owner release instruction. A documentation commit is not a playable release.
