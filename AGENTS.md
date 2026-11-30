# Hapa Wiki Viewer Agent Guide

<!-- HAPA_ECOSYSTEM_AGENT_CONTEXT_START -->
## Ecosystem stage and claim discipline

- Treat this repository's Hapa-facing work as **First Pass / Prototype Stage** unless the owning docs explicitly declare a narrower, evidence-backed maturity for the capability in scope. Never imply a general stability, compatibility, availability, support, or production-readiness guarantee.
- `Core` means important to current ecosystem operation, not production-ready. Preserve explicit local states such as released, verified, MVP, scaffold, deprecated, or archive/reference, and keep each claim bounded to its evidence.
- Use Hapa as an artist kit: apps/nodes are work surfaces or specialized paints, Cards/Decks are reusable swatches and recipes, agents are paintbrushes, and protocols keep the canvas attributable and reversible. Begin from the nearest existing app, Card, agent pattern, or protocol as a jump-off point; inspect it, adapt it, verify it, and write useful evidence back.
- Preserve origin ownership, custody, authority, privacy, licenses, upstream attribution, and lineage. Hapa presence or integration never transfers upstream ownership.
- The open invite to for-profit and nonprofit teams is exploratory. Do not imply partnership, endorsement, acceptance, compatibility, decentralization, funding, nonprofit status, commerce capability, or commercial terms without separate evidence and explicit human approval.
- Canonical guidance: `$HAPA_FRONT_DOOR_ROOT/docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md` ([public copy](https://github.com/calderwong/hapa/blob/main/docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md)).
<!-- HAPA_ECOSYSTEM_AGENT_CONTEXT_END -->

## Node Role

`hapa-wiki-viewer` is the local Electron reader/editor surface for `Hapa_Worldbuilding_Wiki`. It renders, indexes, searches, comments on, and imports into the canonical Markdown vault while leaving that vault as the source of truth.

## Source Of Truth

- `README.md` defines verified app behavior, inputs, outputs, scripts, and local access boundaries.
- `src/` owns Electron main/preload/renderer code and wiki indexing behavior.
- `scripts/` owns index, WikiOps, YouTube, artifact, MassiveHistory, and Dev Proto import helpers.
- `test/` covers indexer and WikiOps behavior.
- `SECURITY.md` defines publication secret checks.
- The canonical content root is provided by `HAPA_WIKI_ROOT` or `HAPA_WIKI_PATH`; local operator defaults may point at the desktop wiki vault.

## Safe Edit Boundaries

- Do not treat viewer-generated indexes or WikiOps SQLite data as the canonical wiki source.
- Do not commit private raw imports, local Takeout data, WikiOps DB sidecars, packaged app bundles, generated media, `.env`, or credential files.
- Keep preload filesystem access narrow and explicit.
- Preserve wikilinks, frontmatter, backlinks, source paths, and retrieval IDs when changing indexing behavior.
- The optional WikiOps HTTP API is local-trust tooling; do not bind it to untrusted networks without auth.

## Hapa Connectivity

- Reads Markdown wiki pages, raw source folders, media references, card metadata, and import/export source libraries.
- Produces viewer state, app indexes, WikiOps comments/versions, generated/imported pages, and navigation/search surfaces.
- Related nodes: `Hapa_Worldbuilding_Wiki`, `hapa-lance-node`, `hapa_second_brain`, `hapa-lore-node`, `hapa-anvil-node`, and Overwatch operations.
- Source code and tiny fixtures can publish; raw/private imports and heavy generated indexes should become vault manifests.

## Completion Commit Protocol

- A source or documentation task is not complete until its intended changes are verified and recorded in a focused commit.
- Before committing, inspect the worktree and staged diff, then stage only the files intended for the task.
- Never commit credentials, runtime databases, logs, generated media, build outputs, private payloads, or workstation-specific absolute paths.
- Use a focused commit message, preserve the repository's configured identity, and never rewrite global Git identity settings.
- A commit does not authorize a push, merge, deployment, or other external action; those require the task's explicit authority.
- If required verification fails, the task is not complete: keep the failure visible and report the blocker.

## Verification

```bash
npm test
npm run index
```

Run import scripts only when their target source libraries and wiki-write side effects are intended.


## New Application Build Gate

Whenever an agent picks up, resumes, or receives a handoff for a new application build task, it MUST complete this gate before implementation:

1. Re-read `$HAPA_FRONT_DOOR_ROOT/docs/HAPA_PROTOCOL_STANDARDS.md` on every pickup, resume, or handoff; a prior task review does not carry forward.
2. Confirm the intended app root and repository boundary. Every new standalone app MUST be initialized as its own Git repository before implementation files are created. If the app intentionally belongs in a monorepo, verify that the app path is tracked by that repository before implementation; do not create an accidental nested repository.
3. Inspect `git status --short --branch`, then establish or update the app README and `AGENTS.md` so Hapa standards remain visible inside the repository.
4. Record the standards review and verified repository root in the task, handoff, session note, or append-only board evidence.
