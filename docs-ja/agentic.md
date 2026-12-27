# エージェントファーストの Wick 0.7 { #agentic-first-wick-07 }

Wick 0.7 と Lantern 1.2 は、**人間のクリエイターと自律型コーディングエージェント（Claude Code、Codex、Gemini Ultra）**が協働して、3DS クラスの 3D ゲームやキレのあるレトロ作品を数分で構築・検証・パッケージ化し、Web・iOS・macOS・Android へ同時公開できるよう最初から設計されています。

## Wick が AI コーディングエージェントに最適な理由 { #why-wick-for-agents }

1. **曖昧さゼロの静的型と明示的なオプショナル（`T?`、`??`）:** 1 フレームも実行する前に、コンパイル時診断が行番号と型の不一致を正確に指摘します。
2. **決定論的な 60 Hz フレーム境界とヘッドレス検証:** すべてのゲームは CRC-32 検証済みの単一 `LANTPKG1`（`.lant`）カートリッジにパッケージ化され、120 フレームの WASM ヘッドレス自動プレイテスト監査で動作保証されます。
3. **一貫したエンジン API（`lt.*`）:** 関節リグ、壁滑り 3D 物理、1024×1024 ソフトシャドウ、手描きノーマルマップ素材、24 音 48 kHz リバーブ付きオーケストラ音源を、型付きの `lt.*` 呼び出しだけで制御できます。
4. **Web ＆ macOS ネイティブのエージェント統合スタジオ:** 3 ペイン構成の [Web Agentic Studio](https://play.famemu.aulenor.com/studio) または macOS 版 Famemu アプリ内蔵のネイティブ SwiftUI **Agentic Studio** から、マルチファイル設計図の挿入、Agent Context Pack のワンクリックコピー、JSON パッチ適用、Steam 準拠カバー＆スクショ撮影、ストア直接公開まで完結します。

---

## エージェント向け機械可読リファレンス { #machine-readable-specs }

Claude Code、Codex、Cursor、Gemini に次の URL をそのまま渡せます：

| リソース | URL | 用途 |
|---|---|---|
| **`llms.txt` 完全 API ＆ エンジン仕様** | [`https://play.famemu.aulenor.com/llms.txt`](https://play.famemu.aulenor.com/llms.txt) | `lt.*` 3D GPU・リグ・物理・音源・`.lant` 仕様のコンパクトな完全契約 |
| **開発者ポータル ＆ API キー** | [`https://play.famemu.aulenor.com/developers`](https://play.famemu.aulenor.com/developers) | `fmk_live_...` 公開トークン発行と Steam 準拠チェックリスト公開 |
| **3 ペイン Web Agentic Studio** | [`https://play.famemu.aulenor.com/studio`](https://play.famemu.aulenor.com/studio) | マルチファイル `.wick` IDE、60 FPS WebGL2 プレビュー、120 フレーム監査、JSON パッチ連携 |
| **Famemu ドキュメントハブ** | [`https://famemu.aulenor.com/ja/docs/`](https://famemu.aulenor.com/ja/docs/) | アーキテクチャ、Steam カバー指針、マルチエンジン（Ember 8/16/32 + Lantern 1.2）ガイド |

---

## エージェント CLI ワークフロー（`famemu`） { #agentic-cli-loop }

ゼロ依存 Node CLI（[`alikatgh/lantern/tools/famemu-cli/famemu.mjs`](https://github.com/alikatgh/lantern/tree/main/tools/famemu-cli)）でローカル完結ビルド＆公開が可能です：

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

## 構造化 JSON パッチ連携（Studio ↔ エージェント） { #json-patch-bridge }

[Web Agentic Studio](https://play.famemu.aulenor.com/studio) とネイティブ **macOS Famemu Studio** の両方が、AI コーディングエージェントからの JSON パッチを 1 クリックで適用できます：

```json
{
  "files": {
    "main.wick": "import \"world.wick\"\nimport \"combat.wick\"\n...",
    "world.wick": "fn draw_world(t: num) { ... }",
    "combat.wick": "fn swing_sword() { ... }"
  }
}
```

適用後、全マルチファイルが即時更新され、50 ms 未満で再コンパイル・120 フレーム WASM 監査・60 FPS ライブ描画が走ります。

---

## Steam 準拠のストア公開チェックリスト（必須） { #steamworks-checklist }

Famemu ストアへ公開するすべての作品は、以下の Steam 品質基準を満たす必要があります：

- **16:9 描き下ろしヘッダーカバー画像**（`--cover`、1200×675 または 16:9 PNG/WebP）— 全タイトル必須。
- **ゲームプレイスクリーンショット 1〜4 枚**（`--shot`、Studio 内のライブ画面から 1 クリックで撮影可能）。
- **タイトル・短いキャッチコピー・詳細説明・ジャンル・2 個以上のタグ・レーティング・バージョン**。
- **検証済みカートリッジバイナリ**（有効な `LANTPKG1`＋CRC-32 の `.lant`、または `.nes`/`.sfc`/`.e32`）。
