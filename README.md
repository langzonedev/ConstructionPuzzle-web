# Bramblebridge · Lang Systems Arcade

**[Play Bramblebridge on GitHub Pages](https://langzonedev.github.io/ConstructionPuzzle-web/site/)** · On a phone or tablet, turn your device sideways and tap **Go**

Get a fox, a wolf and a bear to shelter across eight crossings. The first four take you through flooded mountain passes and a failing dam. The final four cross lava fields and an abandoned foundry. Build too late and an animal can lose its grip. Build too early over lava and the deck can burn through before the bear makes it across.

**Playtest candidate 0.2.0** · [Build 0.2.0-63e587c28fa3](site/release.json) · 20 December 2026. This repository contains the complete static PWA in [site/](site/).

## Try it locally

From the repository directory, serve only `site/` over local HTTP. With Python 3 installed, run the following command and open [the game](http://127.0.0.1:4173/).

```sh
python -m http.server 4173 --bind 127.0.0.1 --directory site
```

Landscape works best. The gear menu reports when offline play is ready. Installation requires browser support and a secure origin such as HTTPS or loopback. Close all game windows to activate an available update. The game saves completed crossings, optional insignias and settings in this browser when storage is available. Earlier completions carry over and golden acorns become insignias. Reloading starts a fresh attempt.

## Play

| Action | Touch or mouse | Keyboard |
| --- | --- | --- |
| Start, pause, resume | Go or pause control | Space |
| Build | Pick Deck or Brace. Drag between pins or tap a gap to preview and tap again to confirm. | 1 or 2, arrows to choose a gap, Enter twice |
| Recover the kit | Choose Reclaim and tap an empty span | 3, arrows, Enter |
| Cancel or undo | Tap away from the preview or use Undo | Esc or Z |
| Secure the drawbridge | Tap Latch once docked | L |

The clock shows how long until the flood or lava reaches the banks. Watch the **Grip** countdown at open gaps and closed gates. The flame beneath a volcanic gap shows how long a new deck will last. Its timer starts on placement.

The portraits show each animal’s weight. A deck marked **3 / 1** is carrying three units against a limit of one. You have 2.4 seconds to add a brace before it breaks. A brace adds three units of capacity. A **Clear** marker means the whole party is across and you can reclaim the kit.

Use the gear menu for **Relaxed** mode to build while paused with the same unlocks. Choose a crossing from the map to replay it for an insignia.

## Verification and distribution

The candidate has been exercised in desktop browsers with mouse, keyboard and emulated touch. Automated checks covered all eight rescues, offline restart, local saves, interruption and update handling. Physical touch, home-screen installation and first-time player feedback still need human testing.

All browser assets are self-contained. For hosting, serve the contents of `site/` unchanged, preserve relative paths and use a trailing slash at the game root. The service worker checks asset hashes before accepting a revision. [Credits and font licences](site/credits.txt) ship with the game.

[Game brief](docs/PROJECT_BRIEF.md) · [Interaction and art direction](docs/UX_AND_ART_DIRECTION.md) · [Acceptance contract](docs/ACCEPTANCE_CRITERIA.md) · [Release contract](docs/RELEASE_CONTRACT.md)
