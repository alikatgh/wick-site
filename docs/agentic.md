# Agentic-First Wick 0.7

Start with a small playable game, local verification, and a release plan. Coding agents need no publisher credentials. The creator reviews the game and decides when to publish.

## Before you start

Use Node.js 20 or newer in an empty directory. The runtime command checks the downloaded build against the hash pinned in the CLI. Stop if verification fails. Public uploads and new API keys are paused.

Edit `my-quest/main.wick`, rerun the check, then inspect the plan’s listing, files, media hashes, cartridge hash, runtime hash, and digest. `plan` stays local and does not publish or use a key. Passing 120 simulated frames does not replace playing the game and reviewing its artwork.

## Machine-readable specs for your agent

- [Lantern CLI](https://play.famemu.aulenor.com/sdk/famemu.mjs)
- [Studio](https://play.famemu.aulenor.com/studio)
- [Developer Portal](https://play.famemu.aulenor.com/developers)
- [Machine-readable engine spec](https://play.famemu.aulenor.com/llms.txt)
- [Capabilities](https://play.famemu.aulenor.com/api/spec)

## Agentic CLI Loop (`famemu`)

```bash
mkdir -p tools/famemu-cli
curl -fsS https://play.famemu.aulenor.com/sdk/famemu.mjs -o tools/famemu-cli/famemu.mjs
node tools/famemu-cli/famemu.mjs runtime
node tools/famemu-cli/famemu.mjs init my-quest --template 3ds-zelda
node tools/famemu-cli/famemu.mjs check my-quest --json
node tools/famemu-cli/famemu.mjs plan my-quest --json
```

Stop for creator approval. A platform permission or a scoped API key grants technical access; neither authorizes a release. Only the creator’s trusted release environment injects `FAMEMU_API_KEY`. After review, it runs `publish my-quest --approve <reviewed-plan-digest>` through the same CLI, with exactly the same runtime and listing options as `plan`. Changed input invalidates approval. Never put a key in a command, chat, project file, agent context, or browser storage.

## Review changes in Studio

Open [Studio](https://play.famemu.aulenor.com/studio), save a checkpoint and inspect the proposed changes before applying them. Play the result, capture a frame and export the cartridge. Reopen a checkpoint if the edit changed how the game feels.

## When publishing resumes

[Open the Developer Portal](https://play.famemu.aulenor.com/developers) and sign in through the existing [Aulenor SSO](https://auth.aulenor.com/) before key administration or browser publishing. Anonymous Studio workspaces cannot publish. Keys default to `publish`; grant `manage` or `analytics` only when needed and revoke unused keys. Key material appears once and belongs in the creator’s private secret manager, never an agent prompt. Optional [2FA and recovery codes](https://auth.aulenor.com/security?return_to=https%3A%2F%2Fplay.famemu.aulenor.com%2Fdevelopers) are managed by Aulenor.

`POST /api/publish` requires a verified Aulenor session or a valid `publish`-scoped bearer. Browser session writes require the exact same-origin Origin; key administration requires verified SSO. Packages are limited to 4 MiB, images to 1500 KiB, and galleries to four screenshots. Inspect errors and confirm the returned store page, play link, and catalog entry after an authorized successful response; never assume publication from a local plan.

Prepare a 16:9 cover, one to four gameplay screenshots, an accurate title, description, genre, tags, content rating, and version. CLI artwork options use `--cover ./cover.png --shot ./shot1.png,./shot2.png` (a comma-separated list, not repeated `--shot`). Include the same options in plan and publish.
