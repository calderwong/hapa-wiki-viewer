# Hapa Wiki Viewer Interface Contract

The implemented product surface is the local Electron reader/editor launched with `npm start`. It indexes, renders, searches, comments on, and imports Markdown while preserving the wiki vault as canonical source of truth.

Repository scripts (including local WikiOps tooling) are operational tools, not a stable product CLI or public network API. Run `npm test` for the safe app-level check; avoid import/write scripts unless their side effects are intended.
