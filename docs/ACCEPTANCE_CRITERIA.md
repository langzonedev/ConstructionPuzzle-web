# Construction Puzzle — acceptance criteria

The tables preserve the initial acceptance baseline. For the current candidate, see [test coverage and outstanding device checks](../README.md#verification-and-distribution). Physical device and human playtests remain open.

The first playable is a landscape, one-screen construction puzzle. Three autonomous pack creatures travel in a known order while water rises. The player places decks and braces, reclaims cleared crossings, and operates one authored load-driven hinged platform and latch. Two load classes, light and hauler, share the same initial base walking speed. Overtaking and procedural behaviour are outside this slice.

Use [UX_AND_ART_DIRECTION.md](UX_AND_ART_DIRECTION.md) alongside this document. The four puzzles below are the complete initial content scope. Public deployment, a larger campaign, arbitrary mechanism construction and full rewind are later work.

## Gate order

| Gate | Priority | What it establishes | Initial status |
| --- | --- | --- | --- |
| A. Core simulation and physical surfaces | P0 | A loss reflects the rules rather than a rendering or collision error. | NOT RUN |
| B. Construction, occupancy and resources | P0 | Placement, reinforcement and recycling have coherent consequences. | NOT RUN |
| C. Traveller and mechanism behaviour | P0 | Traffic, load and the authored mechanism behave consistently. | NOT RUN |
| D. Start, pause and pressure | P0 | The player understands when the world advances and can recover fairly. | NOT RUN |
| E. Four authored puzzles | P1 | The intended construction-under-pressure loop is playable. | NOT RUN |
| F. Touch, readability and accessibility | P1 | The prototype is usable on the intended devices. | NOT RUN |
| G. Install, offline and durable progress | Later | The game can be distributed reliably as an arcade PWA. | NOT RUN; outside first-playable acceptance |

Resolve P0 defects before using a level playthrough as evidence that a puzzle is fair. Passing a local prototype gate does not authorise public deployment.

## A. Core simulation and physical surfaces

- **Render independence:** use simulation time for movement, water, load accumulation and mechanism state. Rendering must not advance these systems independently.
- **Frame-rate comparison:** replay the same initial state and commands scheduled at the same simulation times under nominal 30, 60 and 120 FPS rendering, then an irregular sequence with short frame-time spikes. Compare at equal simulation time, with the same explicit policy for admitting elapsed time. The proposed tolerance is identical success/failure and event order, event timing within one simulation step, and supported positions within one logical game pixel. Tighten the tolerance if the implementation makes exact agreement practical.
- **Report the actual method:** a synthetic frame-time test is not evidence of physical-device testing at that refresh rate. Record the method used and any unsupported comparison.
- **Atomic commitment:** a valid deck becomes solid and collidable in the same simulation update. A traveller arriving at that moment does not fall through a one-frame gap.
- **Partial construction:** every committed section remains a real surface while the rest of a crossing is unfinished. Only the translucent placement preview has no collision. A whole-crossing completion flag must not switch existing geometry off.
- **Visible geometry:** joints, decks and moving surfaces match their collision geometry. No invisible extension, unshown missing section or decorative bend that materially disagrees with the walkable surface.
- **Stable support:** resting or walking on a supported surface does not create repeated falling, jitter, teleporting or unintended horizontal acceleration.

These are game-physics criteria. Do not describe the load model as validated structural-engineering analysis.

## B. Construction, occupancy and resources

- A cancelled or invalid placement changes neither the world nor the material count. The committed result matches the last valid snapped preview.
- A valid commitment spends its material exactly once. Reclaiming an eligible piece restores it exactly once. Repeated pointer events, undo and restart cannot duplicate resources.
- Treat a span between independently supported landings as in use whenever it supports a traveller. Removing or repositioning its deck or a required support is prevented while occupied. Show why the action was refused.
- Adding a brace to an occupied span is permitted. Operating an authored mechanism with its designed controls is permitted. Occupancy protection must not disable the load-driven puzzle itself.
- An empty span may be reclaimed even if a straggler is still upstream. That traveller waits when it reaches the missing route. The game does not silently rebuild the route or remove the straggler.
- Reclaiming a cleared, independent span does not remove support from another occupied span. Do not lock unrelated construction merely because it is somewhere in the same level.
- Safe undo reverses an eligible construction edit only. It cannot delete a load-bearing occupied piece, reverse the caravan, lower the water or restore a resource twice. Explain an unavailable undo briefly at its target.
- Restart restores the authored starting inventory, creatures, water, structures, latch state and counters. It does not retain hidden stress or a previous attempt's occupancy.

## C. Traveller and mechanism behaviour

- The prototype has three identified travellers, a fixed authored order and visible load classes. Launch spacing and movement rules are reproducible. All begin with the same base speed; no random speed changes or overtaking.
- Travellers keep a consistent following gap. They stop before unsupported steps, closed passages and another stopped traveller. They resume when movement becomes possible and do not push one another into danger.
- Distinguish an absent route from a connected but under-strength route. An obvious gap causes waiting. A complete weak structure can receive a traveller and react to its load under the documented rules.
- A traveller can enter a stable docking platform that is deliberately required to actuate the hinged mechanism **before** a complete route to the far bank exists. A global end-to-end path requirement must not deadlock this puzzle.
- In the introductory mechanism room the hauler leads. Provide sufficient boarding space and keep the exit visibly closed until the platform is docked and latched, so the activating load cannot leave before the player secures the crossing.
- Supported travellers move consistently with a hinged or translating surface. Boarding, rotation, docking and disembarking preserve contact without snapping through the deck or making an unsupported jump.
- Count every supported traveller's load, including queued occupants. Combined load is resolved by the same rules as individual load; the result must not depend on which creature was updated first.
- A stress warning and failure use consistent simulation thresholds. The warning must precede failure by the intended interval and identify the affected structure. Avoid random fractures or an unannounced heavier traveller.
- The authored latch has clear states. Repeated or rapid input cannot bypass its physical limits, create energy, move an occupied platform discontinuously or desynchronise its artwork and collision.

## D. Start, pause and pressure

- **Survey:** the player may inspect the whole scene and inventory indefinitely. Creatures and water are stationary; construction and mechanism edits are unavailable.
- **Go:** the world and toolkit activate together. The visible approach provides time for a deliberate first placement. There is no hidden construction countdown before Go.
- **Standard pause:** movement, water, load timers and mechanisms freeze together. Inspection, restart and settings remain available; world edits are disabled.
- **Relaxed assistance:** pause-to-build is required and clearly described. Slower pacing is an optional later aid, not a substitute. Paused edits change construction/control state without advancing physical motion or elapsed-time effects. The same campaign content and completion unlocks remain available, without punitive restrictions.
- **Interruption safety:** backgrounding, loss of focus or an orientation transition pauses the active attempt. Resuming requires a clear action and does not apply accumulated wall-clock danger. Test this basic safety behaviour in the first playable; durable save-and-resume is a separate later gate.
- Waiting or blocking traffic never stops the rising-water clock during active play. The water's visible hazard boundary agrees with the loss condition; decorative wave crests do not introduce a hidden leading hazard.
- All consequential activity is visible in the fixed prototype playfield. A creature cannot be lost beyond the camera.
- Success requires the defined caravan to reach its destination. Failure identifies the relevant cause in the scene and offers a quick retry. Do not substitute a vague score for a clear outcome.

## E. Four authored puzzles

| Puzzle | Required teaching and solution evidence | Failure case to exercise |
| --- | --- | --- |
| **1. First crossing** | Place a deck across a small gap before the caravan arrives. Show valid snapping, safe waiting and resumption. One imperfect gesture must be recoverable during onboarding. | Leave a gap; creatures wait on real geometry and rising water eventually matters. |
| **2. Heavier load** | A light traveller establishes the basic crossing; a visibly heavier hauler requires a brace. The player can recognise and reinforce the weak structure in time. | Send the hauler onto the insufficient structure; the indicated load rule explains the failure. |
| **3. Reuse the crossing** | Two gaps share one reusable deck/brace allocation. The caravan must clear the first span before it can be reclaimed and used ahead. Finishing both crossings permanently with the starting inventory must be impossible. | Attempt early removal while occupied, then reclaim with a straggler upstream; each action follows the documented rule. |
| **4. Weight-operated passage** | A stable docking platform accepts a traveller, load moves one authored hinged mechanism, and its latch/docking state enables the crossing. This is an environmental mechanism, not an assigned creature job. | Verify waiting, combined load, occupied operation, docking and exit without an end-to-end pathfinding deadlock. |

Introduce individual weight before expecting players to reason about combined load. Keep the first combined-load case deliberate and visually legible. Do not add a fifth puzzle to conceal a weakness in one of these four.

## F. Touch, readability and accessibility

- Exercise a compact landscape phone viewport, a taller/wider landscape phone viewport and a landscape tablet viewport. Record actual sizes. The entire route, water threat, destination and active toolkit remain visible without required zooming or panning.
- Test on a real touch device when available; mouse emulation alone is insufficient evidence for final mobile acceptance. Record any missing device coverage as untested.
- The essential loop needs no fine-pixel targeting, double tap, precise long press or keyboard. A selected anchor and snapped result are visible before release.
- Cancelling a gesture, releasing outside a target, or interacting with a toolbar does not accidentally commit a world edit. Construction does not trigger browser scroll or zoom.
- UI hit areas remain comfortably separated from playable anchors and device safe areas. The camera never moves a target during placement.
- Validity, stress, load class and latch state use shape, motion or icons as well as colour. Essential state is understandable without audio.
- Art and movement make the light/hauler distinction, contact with a surface, waiting and overload readable at phone scale. Preview art is visibly different from a committed part.
- Reduced decorative motion, mute and Relaxed assistance do not hide essential physical motion or change what a structure supports.

### Small playtest gate

Use unfamiliar testers where practical. Record observations rather than inferred satisfaction: can they place the first deck, explain a failure, recognise the hauler's extra load, and understand when reuse becomes safe? The key question for puzzle 3 is whether time is spent making construction decisions or struggling with input. Revise the prototype before expanding content if placement precision dominates.

## G. Later distribution gate

Before a separately authorised public release, add checks for PWA installation, offline assets and restart, service-worker update behaviour, durable campaign progress, supported browsers and deployment-path correctness. A refresh must not mix incompatible asset versions. Distinguish restoring completed progress from resuming a running simulation.

These are later requirements, not implied capabilities of the first playable. They do not replace the interruption-safety check in gate D.

## Recording evidence

For an executed check, record the build/commit, puzzle, device/browser, mode, concise steps, observed outcome and verdict: **PASS**, **FAIL**, **BLOCKED** or **NOT RUN**. Capture a screenshot or short recording only when it helps explain the result. A test file existing, a build completing, or a menu opening is not evidence that a gameplay gate passed.

Prefer a small number of regression tests for the concrete risks above over a large suite that repeats implementation details. Keep unresolved P0 defects explicit. Do not update this document's initial status to completed without corresponding evidence.
