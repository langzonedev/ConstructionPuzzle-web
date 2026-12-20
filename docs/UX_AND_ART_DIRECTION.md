# Construction Puzzle — UX and art direction

This is the initial interaction and art direction for [Bramblebridge](../README.md). Human testing is still needed to assess feel and legibility.

## Experience to build

The player is a route builder helping a small caravan cross a landscape as water rises. The appeal is watching a construction carry a living load, noticing the next problem, and having just enough time to make the route work.

The prototype uses a fixed, one-screen side view with three autonomous pack creatures. The player directly places decks and braces, reclaims cleared crossings, and operates one authored hinged platform and latch. Creatures have light and hauler load classes, a known order and the same initial base walking speed.

The first four puzzles teach crossing, heavier load, recycling between two gaps, and a weight-operated passage. Limit the interaction and visual language to those needs. This is not a creature-job assignment interface or an unrestricted machinery editor.

See [ACCEPTANCE_CRITERIA.md](ACCEPTANCE_CRITERIA.md) for the proposed validation gates. All testing is initially **NOT RUN**.

## Core presentation principles

1. **The world explains the problem.** The approaching caravan, gap, available attachment points and rising water should communicate urgency without a wall of instructions.
2. **Construction looks usable when it is usable.** A translucent preview is imaginary; a solid committed section is real. Appearance and collision change together.
3. **Each failure has a visible cause.** The player can identify the missing connection, overloaded support, mistimed mechanism or water threat.
4. **Touch input is forgiving; outcomes are consistent.** Difficulty comes from choosing and sequencing a solution.
5. **Characters matter individually.** Three readable travellers are sufficient. Use their visible packs, posture and reactions to make the journey engaging.

## Screen and camera

- Use one authored logical playfield fitted into the available landscape viewport. Keep the entire journey and relevant water threat visible.
- The world composition must work on a compact landscape phone as well as a tablet. Leave space for the toolkit and device safe areas when authoring terrain.
- Avoid required zooming and panning in this slice. Do not add automatic tracking that hides the next crossing or a waiting straggler.
- Pause safely during an orientation transition. A portrait orientation hint may invite rotation, but must not allow the active attempt to continue behind it.
- Keep the interactive layer visually distinct from distant scenery. Background movement should be slow and restrained.

## Minimal HUD

Keep persistent interface elements limited to:

| Element | Purpose |
| --- | --- |
| Compact deck/brace tray with remaining counts | Shows the available construction resources. |
| Pause control | Gives predictable access to inspection, settings and restart. |
| Three small traveller/destination indicators, if needed | Clarifies completion without duplicating the scene with a large scoreboard. |

During Survey, show a clear **Go** action and a short indication that construction begins with the journey. During pause, show the mode, restart and assistance options. Tool explanations should be short, contextual and dismissible.

Water provides the deadline in the scene. Avoid adding a separate countdown unless testing shows the environmental threat is insufficiently clear. If a numerical estimate is introduced, derive it from the same simulation rules and do not present an uncertain prediction as an exact promise.

No score ticker, lives counter, minimap, character inventory or permanent tutorial paragraph is needed for these four puzzles.

## Construction interaction

### Place

1. Select a large part icon.
2. Highlight legal starting attachment points.
3. Drag from an attachment point towards a destination.
4. Show the snapped preview, its endpoints and the material that would be used.
5. Release to commit a valid placement.

A cancelled or invalid placement is free. The object must not jump to a different location after release. A rejected placement gets a brief local cue, not a modal dialog.

Use generous snap regions and comfortably separated targets. As an initial layout target, primary controls should have roughly 48 CSS-pixel hit areas; validate the actual composition on touch hardware. Avoid adjacent anchors whose invisible hit areas create unpredictable selection. Large hit areas must not obscure the visible attachment point or cover unrelated controls.

No essential action should require a precise double tap, a long press or manipulation of a tiny rotation handle. Do not let a gesture intended for a toolbar commit a piece behind it.

### Reinforce and reclaim

A brace shows where it will carry load before commitment. Reinforcing an occupied span is allowed and should feel immediate.

Reclaim is a deliberate tool/action with an explicit eligible target. An occupied span, or a support required by that span, displays a small **in use** cue and cannot be removed. Cleared independent spans can be reclaimed even when a traveller is still upstream. The player must be able to understand that consequence from the scene.

Safe undo is available for an eligible edit. It reverses construction only; it is not time travel. If undo would undermine occupied construction, explain the refusal at the relevant structure. Full rewind is outside this slice.

### Operate

The authored mechanism has a large, visible latch control with distinct states. Its intended operation remains available while occupied. Do not use the same gesture for dismantling the mechanism and changing its latch state.

Creatures can board its stable loading/docking platform before the far-bank route is complete. The physical act of loading it is part of the puzzle; the interface must not imply that it is unusable simply because the destination is not yet connected. The introductory room puts the hauler first and shows a small exit gate that opens only after docking and latching, giving the player a clear opportunity to secure the crossing.

## Start, pause and assistance

| Mode or state | World behaviour | Permitted player actions |
| --- | --- | --- |
| **Survey** | Creatures, water and mechanisms are stationary. | Inspect the whole scene and inventory; choose Go. No construction. |
| **Standard play** | World advances at the selected standard pace. | Build, reinforce, reclaim eligible parts and operate mechanisms. |
| **Standard pause** | All simulation systems freeze. | Inspect, restart and adjust settings. No world edits. |
| **Relaxed assistance** | Pause-to-build is available; optional slower pacing can follow testing. | The same construction actions while paused; physical motion resumes with the simulation. |

Relaxed assistance preserves the same campaign completion and unlocks. Do not introduce a diminished completion badge or an access restriction. The prototype has no ranked timing competition to justify that complexity.

The initial approach after Go is a visible preparation window. Tune it so a new player can make a deliberate first placement. Do not give the impression of a calm Survey screen while an unseen timer is already running.

Backgrounding, focus loss and orientation changes pause safely. Returning should show a clear resume action. Durable save-and-resume and offline installation are separate later distribution features.

## Traveller behaviour and animation

Use original pack-creature designs with simple silhouettes that remain distinguishable at phone scale. Species, names and final branding can be settled after the core prototype. The hauler's larger load should be obvious through its pack and posture; do not rely on a numerical weight label alone.

| State | Visual direction |
| --- | --- |
| Walking | Feet contact the surface; stride fits actual movement. Light and hauler differ in posture and motion, while retaining the prototype's common base speed. |
| Waiting | Feet settle, the creature looks toward the unfinished route, and the queue maintains personal space. Avoid an endlessly running animation against an obstacle. |
| Boarding or riding | Weight shifts onto the platform. Feet and body follow the supporting surface without sliding or floating. |
| Load reaction | A heavier step creates a restrained, coherent response in both creature and supported structure. |
| Warning | A brief attentive reaction supports the structure's visible warning; it does not replace it. |
| Arrival | A short individual response makes saving each traveller satisfying. |
| Failure | Freeze or clearly present the relevant cause, then offer a quick retry. Avoid prolonged distress animations. |

Do not add a random speed change to make the hauler seem heavy. Show weight through animation and its physical effect. Distinct animation must not change collider dimensions unpredictably during ordinary walking.

## Art direction

Aim for **stylised illustrated 2D with tangible timber, stone, rope details and soft natural environments**. Use a restrained palette: cooler water and distant scenery, readable earth and timber in the playfield, and a small warm accent for important interactive elements.

The art should be native to the game's geometry and movement. Design characters, terrain, construction pieces and mechanism joints as parts of one visual system. Do not place a static promotional illustration over unrelated placeholder animation and treat that as integrated artwork.

For the prototype, clean original shapes and a small, consistent animation set are enough. Generated imagery, elaborate sprite sheets and final promotional art are not prerequisites for proving the game.

### Construction language

- Decks have readable endpoints, a usable top surface and visible joints.
- Braces clearly meet the structure they support. The silhouette explains their role.
- Hinges rotate around the visible pivot; latches have visible engaged and released positions.
- Stress uses a consistent combination of deformation, joint motion and a local shape/icon cue. Colour reinforces the warning but is never its sole carrier.
- Piece previews remain translucent with a distinct outline. Committed pieces become visually solid in the same update that makes them physical.
- Structural motion follows the actual game state. Decorative bend must not leave feet floating above an unchanged collider.

### Environment and water

Keep the background quieter than the interactable world. Avoid rotating decorative geometry, restless outlines or high-frequency surface patterns that compete with small moving characters.

The water rises in a steady, readable way under the level's rules. Cosmetic waves must not suggest an unsafe area ahead of the actual hazard or conceal one behind the visible boundary. A stable waterline cue and progressively reduced dry space should explain the danger.

Use natural scene lighting and restrained contact shadows. Important objects should remain readable through contrast and shape; avoid a permanent character glow as the default visibility solution.

## Onboarding and feedback

Teach through four short authored puzzles, with each introducing one main idea:

1. An obvious crossing and a highlighted attachment point establish deck placement.
2. A visibly heavier pack establishes the need for a brace.
3. A second gap and limited parts establish reclaiming a cleared span.
4. A loading platform, hinge and latch establish weight-operated movement.

Use a short label or pictorial cue when needed, then let the world demonstrate the rule. Show individual load before introducing deliberate combined-load pressure. Do not hide the order of arriving travellers.

On failure, highlight the useful evidence: the overloaded joint, the unfilled gap or the traveller overtaken by water. A concise explanation and immediate retry are more useful than a large score breakdown.

## Sound and accessibility

Sound can reinforce attachment, latch engagement, stress and arrival. Every essential event must also have a visual cue. Respect mute and avoid relying on a precise audio rhythm for construction timing.

Provide colour-plus-shape indications for valid placement, stress and mechanism state. Keep text concise and readable. Decorative motion reduction may reduce water ornament, particles and camera effects, but should preserve physical motion needed to understand a mechanism.

Test touch readability, anchor selection and the clarity of failure causes before expanding the art set. Detailed visual polish is valuable only when it preserves the exact physical relationships the puzzle depends on.

## Scope boundary

The first playable does not need scrolling worlds, character jobs, a large materials catalogue, arbitrary ropes/gears, procedural levels, multiplayer, paid progression, full rewind or public hosting. Preserve the four-puzzle scope until the construction, traffic, load and recycling loop is demonstrably understandable and enjoyable.
