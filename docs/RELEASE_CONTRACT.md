# Browser release contract

**Candidate status** · The browser runtime is in [site](../site/). The [manifest](../site/release.json) records the original contract revision. See the [release notes](../README.md) for test coverage. Production hosting is separate.

Format 1 identifies the game, version, unique build, UTC build time, save schema, level set and contract revision. The sha256 object covers all runtime files except the release metadata and worker. The worker checks these files and the release metadata during installation. Serve the files unchanged, including line endings.

## Repository responsibilities

Application source, source art, level authoring, tests and build tools live in the private authoring repository. This public repository receives a deliberately selected browser runtime and public project documentation.

Browser-delivered JavaScript, levels and runtime assets are available to players and can be inspected. Repository visibility, bundling or minification does not make shipped logic confidential. The proposed game therefore contains no secrets or private-service dependency at runtime.

## Distribution location

The proposed publishable output lives under `site/`. Hosting should publish that directory only; repository-root planning documents are not the game entry point. Implement the hosting workflow after the build approach and release instruction are established.

The distribution may include:

- `site/index.html` and any required public fallback page.
- `site/assets/` containing the built browser code, styles, selected runtime art and audio.
- `site/icons/` and a web app manifest when PWA packaging is ready.
- A service worker when its offline and update behaviour has passed the applicable checks.
- `site/release.json` containing public build and compatibility identifiers.
- Public asset credits and applicable runtime licences.

Adapt exact emitted asset filenames to the chosen build tool, while preserving this explicit output boundary. Do not copy all private files and attempt to remove sensitive files afterwards.

## Candidate provenance

Each candidate must identify its game version, unique build ID, build time, save schema version, level-set version and the public contract revision it implements. Define the actual versioned `release.json` schema during implementation.

Keep the private source commit, toolchain, build commands, validation results and matching public candidate commit in the private release ledger. Public identifiers must be sufficient to recognise a deployed build without disclosing internal logs or working notes.

Source maps, source art projects and development-only tools are excluded from a normal public candidate unless deliberately selected for public release. Omitting them is not a security claim about the delivered game code.

## Prepare and promote

1. Implement and validate in the private authoring workspace.
2. Build into a clean candidate directory and inspect the exact output list.
3. Confirm runtime assets may be published and the game runs without private access.
4. Run applicable gameplay, mobile, save, interruption and packaging checks. Record remaining NOT RUN items.
5. Copy the explicit output set to a release branch in this repository and associate it with its private source record.
6. Verify the actual candidate from its intended base path. A successful local build is not deployment verification.
7. Obtain the owner's release instruction for public promotion; then enable or update the chosen hosting and verify the resulting build and a recovery path.

Do not merge or publish a playable production candidate merely because planning documents were committed to `main`. Isolated candidate review and production release are distinct steps.

## First playable and later PWA packaging

The first milestone proves live construction, pressure and input quality. The browser game should remain local-first and avoid unnecessary services.

PWA packaging is a later release gate: after the necessary assets have been cached, verify the promised offline play behaviour, stable local saves and consistent updates. Avoid combining old runtime code with new level data or replacing the running version mid-level. If packaging is incomplete, describe the candidate as a browser prototype rather than claiming a complete offline PWA.

## Public release notes

State what the release changes, which build is deployed, what was actually tested and any material limitation. Keep the arcade listing and artwork consistent with the real playable experience. Do not list planned mechanics as shipped features.
