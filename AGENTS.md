# Construction Puzzle web — agent instructions

## Current state

This public repository contains preliminary project documentation. No game implementation or published playable build is claimed.

Read the public brief, interaction/art direction, acceptance criteria, release contract and companion handoff before changing it. Apply current owner instructions first. Preserve the construction-and-rescue premise and resolve routine implementation choices in the authoring workspace.

## Purpose and boundary

Use this repository for public product requirements and deliberately selected browser distribution files. Author source, development tests, internal design notes and build tooling in the private companion. Public runtime JavaScript and assets are inspectable and must be safe to disclose.

Do not mirror an entire private repository, publish authoring projects or include credentials, local configuration, internal notes, test traces or private build logs in a runtime bundle. The browser must not need private repository credentials, a private package registry or a private runtime API to play the first version.

## Changes and release

Documentation bootstrap on the agreed default branch is authorised by the owner's repository request. Prepare game distributions on a reviewable release branch and follow `docs/RELEASE_CONTRACT.md` for an actual promotion. The current documentation task does not itself authorise enabling a production deployment or adding a game card to the live arcade.

Keep the public contracts self-contained. Record their revision in each implementation candidate. Do not claim that proposed requirements are already implemented or that unexecuted acceptance checks passed.

Preserve unrelated changes. Never force-update a branch to bypass concurrent work. Keep public-facing documentation free of private working context and unrelated user information.
