# Bramblebridge · Lang Systems Arcade

**[Play Bramblebridge on GitHub Pages](https://langzonedev.github.io/ConstructionPuzzle-web/site/)** · On a phone or tablet, turn your device sideways and tap **Go!**

Build a route home for three woodland travellers before the flood reaches them. The four puzzles take the caravan from a sunlit valley to a moonlit drawbridge.

**Playtest candidate 0.1.0** · [Build 0.1.0-34a19e470fe6](site/release.json) · 20 December 2026. This repository contains the complete static PWA in [site/](site/).

## Try it locally

From the repository directory, serve only `site/` over local HTTP. With Python 3 installed, run the following command and open [the game](http://127.0.0.1:4173/).

```sh
python -m http.server 4173 --bind 127.0.0.1 --directory site
```

Landscape works best. The gear menu reports when offline play is ready. Installation requires browser support and a secure origin such as HTTPS or loopback. Close all game windows to activate an available update. Completed rooms, optional golden acorns and preferences are saved on this browser when storage is available. Reloading starts a fresh attempt.

## Play

| Action | Touch or mouse | Keyboard |
| --- | --- | --- |
| Start, pause, resume | Go! or pause control | Space |
| Build | Pick Deck or Brace. Drag between pins or tap a gap to preview and tap again to confirm. | 1 or 2, arrows to choose a gap, Enter twice |
| Recover the kit | Choose Reclaim and tap an empty span | 3, arrows, Enter |
| Cancel or undo | Tap away from the preview or use Undo | Esc or Z |
| Secure the drawbridge | Tap Latch once docked | L |

The small numbers on the portraits show weight. An overloaded deck gives a short warning. You can add a brace even while someone is crossing. Relaxed mode lets you build while paused and keeps every unlock. The trail menu lets you replay completed rooms.

## Verification and distribution

The candidate has been exercised in desktop browsers with mouse, keyboard and emulated touch. Automated checks covered the four rescues, offline restart, local saves, interruption and update handling. Physical touch, home-screen installation and first-time player feedback still need human testing.

All browser assets are self-contained. For hosting, serve the contents of `site/` unchanged, preserve relative paths and use a trailing slash at the game root. The service worker checks asset hashes before accepting a revision. [Credits and font licences](site/credits.txt) ship with the game.

[Game brief](docs/PROJECT_BRIEF.md) · [Interaction and art direction](docs/UX_AND_ART_DIRECTION.md) · [Acceptance contract](docs/ACCEPTANCE_CRITERIA.md) · [Release contract](docs/RELEASE_CONTRACT.md)
