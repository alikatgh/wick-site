# The wick blog

- [Wick 0.8 & Lantern 1.3/1.4: Genuine 3D Motion Core, 24-Bone GPU Skinning & Portable C++ WASM Extensions](2026-12-29-wick-0.8-motion-and-cpp-extensions.md) — 2026-12-29
- [Wick 0.7 / Lantern 1.2: a better loop for building games](2026-12-29-studio-workflow.md) — 2026-12-29

- [Wick 0.7 & Lantern 1.2: 3DS-Class Worlds, Agentic Studios, and Steam-Grade Publishing](2026-12-27-wick-0.7-agentic-3ds.md) — 27 December 2026
- [Grounded sprites and frame telemetry in Lantern](2026-10-17-agentic-2d-primitives.md) — 17 October 2026
- [Human scale and mouse input in painted 2D scenes](2026-10-16-nyurgun-playable-world.md) — 16 October 2026
- [Nyurgun 0.4.16: a clearer menu, journey book and duel](2026-10-15-nyurgun-menu-and-duel.md) — 15 October 2026
- [Nyurgun 0.4.15: five painted worlds and clearer combat](2026-10-15-nyurgun-five-painted-worlds.md) — 15 October 2026
- [Nyurgun: painted worlds, characters and story in Wick](2026-10-12-nyurgun-painted-worlds.md) — 12 October 2026
- [Wick 0.3: bits you can build with](2026-10-06-release-0.3.md) — 6 October 2026


Design notes, release posts, and evidence for language decisions — the same
role the [Go blog](https://go.dev/blog/) plays for Go: not marketing fluff,
but a durable public record of *why* the language looks the way it does.

wick grows only when a real game pays for a feature. The posts below are
that history.

## Posts

| Date | Title |
|---|---|
| 2026-12-29 | [Wick 0.8 & Lantern 1.3/1.4: Genuine 3D Motion Core, 24-Bone GPU Skinning & Portable C++ WASM Extensions](2026-12-29-wick-0.8-motion-and-cpp-extensions.md) |
| 2026-12-27 | [Wick 0.7 & Lantern 1.2: 3DS-Class Worlds, Agentic Studios, and Steam-Grade Publishing](2026-12-27-wick-0.7-agentic-3ds.md) |
| 2026-10-17 | [Grounded sprites and frame telemetry in Lantern](2026-10-17-agentic-2d-primitives.md) |
| 2026-10-06 | [Wick 0.3: bits you can build with](2026-10-06-release-0.3.md) |
| 2026-07-14 | [wick 0.2 — Release notes](2026-07-14-release-0.2.md) |
| 2026-07-14 | [Admitting records](2026-07-14-admitting-records.md) |
| 2026-07-14 | [Store safety is a language property](2026-07-14-store-safety.md) |
| 2026-07-14 | [How we test a tiny language](2026-07-14-how-we-test.md) |
| 2026-07-14 | [Why optionals (a real crash)](2026-07-14-why-optionals.md) |
| 2026-07-14 | [Welcome to the wick blog](2026-07-14-welcome.md) |

## Also read

- [Language overview](../index.md)
- [Agentic-First Wick 0.7 Guide](../agentic.md)
- [Full Changelog (0.2 → 0.7)](../changelog.md)
- [Feature ledger / limits](../limits.md)
- Engine [CHANGELOG](https://github.com/alikatgh/lantern/blob/main/CHANGELOG.md)
- Engine [WICK.md](https://github.com/alikatgh/lantern/blob/main/docs/WICK.md) (in-repo source of truth)

## How to propose a language change

1. Show **code that hurts** in a shipped or in-progress lantern game.
2. Show that a static workaround (bake offline, parallel lists, etc.) is
   no longer clean.
3. Propose the smallest surface that removes the pain — not “feature parity
   with X.”
4. If admitted, land **language + tests + docs + this blog** in one change.

That is the whole process. There is no roadmap committee.
