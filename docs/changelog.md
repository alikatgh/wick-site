# Changelog

Complete release history for the **Wick** programming language and the **Lantern** handheld game engine.

---

## Wick 0.8 / Lantern 1.3 & 1.4 — 29 December 2026

**Genuine 3D Motion Core, 24-Bone GPU Skinning & Portable C++ WASM Extensions**

- **Engine (`Lantern 1.3 Motion Core`)**: Added persistent 40-float biomechanical character solver (`lt.actor_*`) with world-space foot locking, 2-bone analytical leg IK + ankle pitch, pelvis lateral weight-shift & Trendelenburg hip roll, 2-stage coupled cloth chain, turn-in-place pivot stepping, stop-deceleration brace, gaze tracking (`lt.actor_look`), combat hitstop/recoil (`lt.actor_impulse`), and 1200×720 sculpted native macOS/iOS renderer parity.
- **Engine (`Lantern 1.4 Skeleton Skinning`)**: Added up to 24-bone data-driven skeletal hierarchies (`lt.skel_*`) with WebGL2 GPU Linear-Blend Skinning (shadows + PICA200 toon shading) and CPU skinning on native software targets.
- **Language (`Wick 0.8 Extensibility`)**: Added typed `extern "module.wasm" { fn ... }` blocks, `lt.ext_available(mod, fn)`, zero-JIT App-Store-safe WebAssembly MVP executor (140/140 native runtime checks passing), static native C ABI registration (`lt_register_module`), and `famemu ext` C++→WASM compiler.
- **Games & Studio**: Upgraded **Vale of Embers 5.2** (with bundled `locomotion.wasm` driving 5-bone GPU-skinned temple banners), **Kora Night 4.4**, **WickLab 3D 3.3**, and added the **Motion Core 1.4 + Skinned Banner** Studio starter template.

[Wick 0.8 & Lantern 1.3/1.4: Genuine 3D Motion Core, 24-Bone GPU Skinning & Portable C++ WASM Extensions](blog/2026-12-29-wick-0.8-motion-and-cpp-extensions.md)

---

## Studio workflow update — 29 December 2026

Famemu Play 2.0: CodeMirror editing, reviewable proposed changes, undo, and 120-frame preview checks. The CLI prepares an offline release plan without publishing or requiring a key. Browser development features do not establish native app distribution or public publishing availability.

[Wick 0.7 / Lantern 1.2: a better loop for building games](blog/2026-12-29-studio-workflow.md)

---

## Wick 0.7 / Lantern 1.2 — 27 December 2026

**3DS-Class 3D, World-Class Audio, Agentic Studios & Steamworks Publishing**

- **Language (`Wick 0.7`):**
  - Multi-file `import "file.wick"` module bundling with deterministic compile order inside `LANTPKG1` cartridges.
  - Typed 3DS articulated rig APIs (`lt.hero_rig(...)`, `lt.boss_rig(...)`, `lt.actor_anim(...)`) with breathing, walk gait, shield stance, and sword arc trails.
  - Solid circle-vs-AABB sliding collision physics (`lt.move_slide(...)`), combat hitstop frames, directional knockback, and invulnerability blink timers.
- **Engine (`Lantern 1.2`):**
  - Upgraded 1200×720 WebGL2 3DS GPU renderer (3× crisp internal resolution alongside classic 400×240 software mode).
  - 1024×1024 PCF soft shadow maps, procedural hand-painted 256×256 surface textures with automatic normal maps, vertex-lit foliage, and animated water caustics.
  - 24-voice 48 kHz orchestral FM/additive synthesizer with stereo algorithmic hall reverb, dynamic zone leitmotifs, and foley SFX (`lt.bgm_theme(...)`, `lt.sfx_play(...)`).
  - Full keyboard + mouse + gamepad + multi-touch virtual handheld input across Web, macOS, iOS, and Android.
- **Agentic-First Developer Infrastructure:**
  - **3-Pane Web Agentic Studio** (`play.famemu.aulenor.com/studio`) with multi-file explorer, 12-item 3DS prop palette, 120-frame WASM auto-playtest audit, 1-click live screenshot/cover capture, Context Pack export, and JSON Patch applier.
  - **Super-Native macOS Agentic Studio** built in SwiftUI inside Famemu macOS (`⌘R` native build & play, CRC-32 `LANTPKG1` bundler, direct Steamworks publisher).
  - **Steamworks Storefront Playbook** on `play.famemu.aulenor.com` and `famemu` CLI (`--cover`, `--shot`, `--tags`, `--rating`, `--version`, `fmk_live_...` API keys).
  - **All 7 official games upgraded** with bespoke painted 16:9 Steam Header Cover Capsules and live gameplay galleries (`Vale of Embers 3.5`, `Kora Night 2.0`, `Rocket Rush 32/16/8`, `BitLab 8080 2.0`, `WickLab 3D 2.0`).
- **The Wick Book (Version 0.7 PDF & Online Edition — EN & JA):**
  - Re-typeset canonical LaTeX book (`wick-book.pdf` and `wick-book-ja.pdf`) from Version 0.3 to **Version 0.7** with two new chapters: **Chapter 10** (*3DS-Class 3D, Physics, and Orchestral Audio*) and **Chapter 11** (*Agentic Development and Cross-Platform Publishing*), plus updated Grammar and Quick Reference appendices.

---

## Wick 0.6 / Lantern 1.1 — 26 December 2026

**Painterly 3DS Overworld, Oblique 36° Camera & Asset Packing**

- Added Nintendo 3DS-style 36° oblique camera presets, 4-texture terrain splatting, sculpted multi-lobe oak trees, sandstone cottages, and parchment minimap HUD primitives.
- Added browser-native binary asset packing (`.bmp` textures, `.obj` low-poly meshes, `.wav` audio) directly inside `.lant` cartridges with CRC-32 integrity checks.
- Launched `Vale of Embers` as the flagship 3-zone 3DS action-adventure proving ground (Emerald Vale → Sunken Shrine → Obsidian Sanctum).
- Added `#wick=` zero-server shareable links and interactive "Open in Wick Studio →" playgrounds across the EN & JA Wick Book.

---

## Wick 0.5 / Lantern 1.0 — 25 December 2026

**WebGL2 3D Hardware Backend & Unified Multi-Engine Store**

- Shipped the Lantern 1.0 WebGL2 3D hardware backend alongside the deterministic 400×240 software rasterizer.
- Added 2-player WebRTC DataChannel browser netplay with rollback support for Ember 8/16/32 cartridges (`ember-all.wasm`).
- Connected `play.famemu.aulenor.com` with Cloudflare Workers + KV storage and Aulenor Unified SSO (`auth.aulenor.com`).

---

## Wick 0.4 / Lantern 0.9 — 17 October 2026

**Grounded 2D Sprites, Mouse Input & Frame Telemetry**

- Added grounded sprite anchors, human-scale 2D painted scene helpers, mouse pointer input, and per-frame telemetry for automated agent testing.
- Shipped the *Nyurgun* painted 2D adventure milestones (0.4.15–0.4.16).
- See [Grounded sprites and frame telemetry in Lantern](blog/2026-10-17-agentic-2d-primitives.md).

---

## Wick 0.3 / Lantern 0.8 — 6 October 2026

**Bits, Bytes & Words**

- Added `0x` hex and `0b` binary literals, checked `bit_and` / `bit_or` / `bit_xor` / `bit_not` / `bit_shl` / `bit_shr`, explicit `u8` / `u16` wrapping, and `hex` / `bin` formatters.
- Shipped `Bit Lab`, an interactive 8080 register/ALU workbench written in Wick.
- See [Wick 0.3: bits you can build with](blog/2026-10-06-release-0.3.md).

---

## Wick 0.2 — 14 July 2026

**Records, Optionals & Store Safety**

- Introduced typed `record` structs, explicit optionals (`T?` and `??`), and frame-boundary garbage collection designed for zero-stall handheld gameplay.
- See [wick 0.2 — Release notes](blog/2026-07-14-release-0.2.md).
