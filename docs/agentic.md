# Agentic-First Wick 0.7

Wick 0.7 and Lantern 1.2 are built from the ground up so **human creators and autonomous coding agents (Claude Code, Codex, Gemini Ultra)** can co-build, audit, package, and ship 3DS-class 3D games and crisp retro titles across Web, iOS, macOS, and Android in minutes.

## Why Wick is ideal for AI coding agents

1. **Zero-ambiguity static types + explicit optionals (`T?`, `??`):** Compile-time diagnostics pinpoint exact lines and types before a single frame runs.
2. **Deterministic 60 Hz frame boundary & headless verification:** Every game compiles into a single self-contained `LANTPKG1` (`.lant`) cartridge verified with CRC-32 and an automated 120-frame WASM headless playtest audit.
3. **One clean engine surface (`lt.*`):** 3D articulated rigs, 2.5D/3D solid sliding physics, 1024×1024 soft shadows, hand-painted normal-mapped materials, and a 24-voice 48 kHz orchestral synth with hall reverb—all accessible through typed `lt.*` calls.
4. **Native Agentic Studios on Web & macOS:** Open the 3-pane [Web Agentic Studio](https://play.famemu.aulenor.com/studio) or the native SwiftUI **Agentic Studio** inside the macOS Famemu app to drop in multi-file blueprints, copy a structured Agent Context Pack, apply JSON file patches in 1 click, capture Steam-ready screenshots & covers, and publish directly.

---

## Machine-readable specs for your agent

Point Claude Code, Codex, Cursor, or Gemini straight at these canonical specs:

| Resource | URL | Purpose |
|---|---|---|
| **`llms.txt` Full API & Engine Spec** | [`https://play.famemu.aulenor.com/llms.txt`](https://play.famemu.aulenor.com/llms.txt) | Compact, complete `lt.*` 3D GPU, rig, physics, audio, and `.lant` packaging contract |
| **Developer Portal & API Keys** | [`https://play.famemu.aulenor.com/developers`](https://play.famemu.aulenor.com/developers) | Mint `fmk_live_...` publisher tokens and publish with the Steamworks checklist |
| **3-Pane Web Agentic Studio** | [`https://play.famemu.aulenor.com/studio`](https://play.famemu.aulenor.com/studio) | Multi-file `.wick` IDE, live 60 FPS WebGL2 preview, 120-frame audit, JSON Patch bridge |
| **Famemu Docs Hub** | [`https://famemu.aulenor.com/docs/`](https://famemu.aulenor.com/docs/) | Architecture, Steamworks Cover Playbook, multi-engine guide (Ember 8/16/32 + Lantern 1.2) |

---

## Agentic CLI Loop (`famemu`)

Install or run the zero-dependency Node CLI from [`alikatgh/lantern/tools/famemu-cli/famemu.mjs`](https://github.com/alikatgh/lantern/tree/main/tools/famemu-cli):

```bash
# 1. Scaffold a 3DS-class multi-file Wick 0.7 project (includes CLAUDE.md + SKILL.md)
famemu init my-quest --template 3ds-zelda
cd my-quest

# 2. Verify syntax, static types, and multi-file imports
famemu check

# 3. Build a CRC-32 verified LANTPKG1 cartridge (.lant)
famemu build -o my-quest.lant

# 4. Publish to play.famemu.aulenor.com with Steamworks cover + screenshots
export FAMEMU_API_KEY="fmk_live_..."
famemu publish my-quest.lant \
  --title "My Quest" \
  --cover ./cover.png \
  --shot ./shot1.png \
  --shot ./shot2.png \
  --genre "3D Adventure" \
  --tags "3DS,Wick 0.7,Action" \
  --rating "Everyone" \
  --version "1.0.0"
```

---

## Structured JSON Patch Bridge (Studio ↔ Agent)

Both the [Web Agentic Studio](https://play.famemu.aulenor.com/studio) and the native **macOS Famemu Studio** accept structured JSON patches from any AI coding agent. Click **Copy Agent Context Pack** in Studio, paste it to your agent, and apply its returned JSON patch directly:

```json
{
  "files": {
    "main.wick": "import \"world.wick\"\nimport \"combat.wick\"\n...",
    "world.wick": "fn draw_world(t: num) { ... }",
    "combat.wick": "fn swing_sword() { ... }"
  }
}
```

Applying the patch updates all files in the multi-file project tree, recompiles in under 50 ms, runs the 120-frame WASM headless audit, and renders live at 60 FPS.

---

## Steamworks Publishing Checklist (Enforced)

Every published game on Famemu follows the Steamworks storefront quality bar:

- **16:9 Painted Header Cover Capsule** (`--cover`, 1200×675 or 16:9 PNG/WebP) — required for all store listings.
- **1 to 4 Gameplay Screenshots** (`--shot`, live 60 FPS captures — capture directly inside Studio with 1 click).
- **Title, Short Pitch & Full Description**, **Genre**, **2+ Discovery Tags**, **Content Rating** (`Everyone`, `Everyone 10+`, `Teen`), and **Semantic Version**.
- **Verified Cartridge Binary** (`.lant` with valid `LANTPKG1` header + CRC-32, or `.nes`/`.sfc`/`.e32`).
