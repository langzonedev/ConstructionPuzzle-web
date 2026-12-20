# Construction Puzzle — project brief

Status: proposed game design and public project documentation. No playable application or release is supplied by this document.

Date: 20 December 2026.

## The idea

Construction Puzzle is a proposed browser construction and rescue game. You build and operate a route while a small travelling party approaches. They need your bridges and mechanisms, and rising water means you cannot leave them waiting indefinitely.

The intended experience is anticipation, quick construction, understandable physical consequences and the satisfaction of seeing everyone cross safely. The construction direction and pressure from autonomous travellers define the concept. The woodland setting, caravan and exact starter kit below are a recommended first-playable design, subject to review.

## Recommended first playable

The proposed first version follows three small pack creatures through four authored woodland rooms. Two travellers are light; one is a heavier hauler. All begin with the same travel speed. They move autonomously and wait at obvious gaps or closed passages. A connected but weak span can still overload under their weight; choosing sufficient support is the player's responsibility.

You place decks and braces from a finite kit, reclaim unused components from empty crossings, and later operate one hinged platform and latch. A rising flood makes timing matter. Valid construction is placed immediately: the challenge is deciding what to build and when to reuse it.

| Room | Main puzzle |
|---|---|
| Bridge | Connect the first safe crossing before the party needs it |
| Heavy brace | Strengthen the route for the hauler |
| Two gaps, one kit | Reclaim an empty crossing and rebuild farther ahead |
| Weight mechanism | Use a hinged platform, the party's weight and a latch to complete the route |

Each prototype room fits on one screen. The limited scope is intended to prove that the construction and rescue loop is enjoyable before expanding the game.

## Interaction and feel

- Landscape touch play is the primary target, with mouse and keyboard support.
- Components should be easy to select and snap into valid positions.
- Placement previews must make clear what will happen before a component is committed.
- Visible surfaces, support and moving-platform behaviour should agree with what travellers experience.
- A failed attempt should have an understandable cause and a quick restart.
- Water and construction state should communicate the danger with a small, readable interface.

Detailed proposed interaction rules and acceptance checks belong in the companion UX and acceptance documents. Timing, capacities, art and performance are to be established through implementation and playtesting, not treated as already verified.

## Scope boundaries

The first playable focuses on direct manipulation of structures. It does not include assigning jobs to individual creatures, digging, gathering resources, random levels, a large component catalogue, multiplayer, accounts or online leaderboards.

The game is intended to run locally in the browser. Offline installation and update behaviour are later implementation work and must be verified before being advertised as available.

## What success looks like

A new player should be able to see the approaching problem, build a useful crossing on a phone, understand why a structure succeeds or fails, and feel a reason to try again. The two-gap room should make reuse and timing matter. The final prototype room should make the hinged mechanism understandable through its motion and feedback.

Those are development acceptance goals, not claims about an existing build.

## Repository purpose

This public repository is intended to hold the reviewed browser distribution and public documentation. The eventual distribution must contain everything required to run without access to private repositories or credentials.

Browser-delivered JavaScript, levels and assets are public and inspectable. Keeping editable source material elsewhere does not make shipped runtime logic secret. Publication therefore requires reviewing the actual distribution as well as its documentation and asset permissions.

The release contract defines the artifact layout and promotion checks. A future playable release, hosting configuration or deployment workflow will be introduced through an explicitly authorized release step.
