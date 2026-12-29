# Wick 0.7 / Lantern 1.2: a better loop for building games

*29 December 2026 · Famemu Play 2.0 Studio update*

A useful game tool should get you from an idea to a playable change, with enough information to decide what to keep. This update focuses on that loop in [Famemu Studio](https://play.famemu.aulenor.com/studio).

## Edit, preview, and inspect

The CodeMirror editor gives Wick source a proper editing surface. Open a project, change the code, and run it in the preview. A 120-frame check exercises a short slice of execution; inspect its result and then play the game yourself. A passing check does not establish that every level, control, or edge case works.

## Keep control of proposed changes

Review an agent's proposed file changes before applying them. Undo gives you a way back when an experiment does not improve the game. Keep source and useful context together so the next change builds on the current project.

## Prepare a release locally

The [offline CLI workflow](../agentic.md) supports project checks and a local release plan. Inspect the listing, media, cartridge, and runtime before choosing to release. Preparing a plan does not publish a game or need a publisher key. Public publishing availability is separate from these editing and verification features.

## Start with something playable

Try [Kora Night](https://play.famemu.aulenor.com/game/kora-night), explore its project, or [run the first Wick example](https://wick.aulenor.com/#intro-title). Read the [language reference](../index.md) when you need a rule and the [engine API](../engine-api.md) when you need a capability.

This update covers the browser development workflow. Native app distribution and store approval are separate release milestones.
