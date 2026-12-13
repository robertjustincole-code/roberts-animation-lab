# Robert's Animation Lab

Read CLAUDE.md for upstream architecture and verify paths against actual source. Preserve GPL-3.0 and upstream attribution.

## Product requirements
- Support Intel and Apple Silicon macOS using the existing universal build.
- Preserve upstream capture, project storage, onion skinning, playback and export behavior.
- Use navy and gold branding, accessible contrast and large labeled controls.
- Default to a beginner workspace; provide a reversible Studio mode with full upstream controls.
- Add optional local animation challenges without accounts or cloud storage.
- Disable telemetry initialization and keep existing tracking call sites safe.
- Never publish children's personal information or media.

## Development
Use npm ci with the existing lockfile. Run npm run start:electron for local development and npm run build:mac for universal packaging. Check actual Node and macOS requirements before installing. Keep changes on robert-lab until reviewed. Do not overwrite existing project data or change its format without migration tests.

## Acceptance checks
On both architectures: launch, grant camera permission, capture frames, adjust ghost overlay and FPS, play, save and reopen a project, export and play the resulting movie. Verify both modes and keyboard accessibility. Check that telemetry is not initialized. Report untested hardware and packaging explicitly.
