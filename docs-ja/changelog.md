# 変更履歴（Changelog） { #changelog }

**Wick** プログラミング言語と **Lantern** 携帯ゲーム機エンジンの全リリース履歴です。

---

## Wick 0.8 / Lantern 1.3 ＆ 1.4 — 2026 年 12 月 29 日 { #wick-08-lantern-14 }

**本物の 3D モーションコア、24 ボーン GPU スキニング ＆ ポータブル C++ WASM 拡張**

- **エンジン（`Lantern 1.3 モーションコア`）**: ワールド座標フットロック、2 ボーン脚 IK＋足首ピッチ、骨盤横移動・ロール、2 段結合クロス物理、その場ピボットステップ、視線追従（`lt.actor_look`）、ヒットストップ＆衝撃リコイル（`lt.actor_impulse`）を備えた 40 フローティング決定論モーションコアと 1200×720 ネイティブ macOS/iOS 描画を追加。
- **エンジン（`Lantern 1.4 GPU スキニング`）**: 最大 24 ボーンのデータ駆動スケルトン（`lt.skel_*`）と WebGL2 GPU / ネイティブ CPU スキニングを実装。
- **言語（`Wick 0.8 C++ 拡張`）**: 型安全 `extern "module.wasm" { fn ... }`、`lt.ext_available`、App Store 準拠の JIT 不使用 WebAssembly MVP 実行器、静的 C ABI 登録（`lt_register_module`）、および `famemu ext` ビルドツールを追加。
- **公式タイトル＆Studio**: **Vale of Embers 5.2**（同梱 `locomotion.wasm` で揺れる 5 ボーン GPU スキニング旗）・**Kora Night 4.4**・**WickLab 3D 3.3** と Wick Studio テンプレートを更新。

[Wick 0.8 ＆ Lantern 1.3/1.4：本物の 3D モーションコア、24 ボーン GPU スキニング ＆ ポータブル C++ 拡張](blog/2026-12-29-wick-0.8-motion-and-cpp-extensions.md)

---

## Studio ワークフロー更新 — 29 December 2026

Famemu Play 2.0：CodeMirror エディタ、変更案の確認、元に戻す操作、120 フレームのプレビューチェック。CLI ではキーなしでローカルの公開計画を作成できます。計画の作成は公開ではなく、ネイティブアプリの配布や一般向け公開機能の提供を意味しません。

[Wick 0.7 / Lantern 1.2：ゲーム制作の反復を、もっと確かに](blog/2026-12-29-studio-workflow.md)

---

## Wick 0.7 / Lantern 1.2 — 2026 年 12 月 27 日 { #wick-07-lantern-12 }

**3DS クラス 3D 表現・オーケストラ音源・エージェント統合スタジオ ＆ Steam 準拠公開**

- **言語（`Wick 0.7`）:**
  - `LANTPKG1` カートリッジ内で決定論的な順序で解決されるマルチファイル `import "file.wick"` に対応。
  - 呼吸・歩行サイクル・盾構え・剣閃トレイルを備えた型付き 3DS 関節リグ API（`lt.hero_rig(...)`、`lt.boss_rig(...)`、`lt.actor_anim(...)`）を追加。
  - 円対 AABB の壁滑り物理（`lt.move_slide(...)`）、ヒットストップ、方向性ノックバック、無敵点滅タイマーを標準搭載。
- **エンジン（`Lantern 1.2`）:**
  - 1200×720 の 3 倍解像度 WebGL2 3DS GPU レンダラへ刷新（従来の 400×240 ソフトウェア描画とも切替可能）。
  - 1024×1024 PCF ソフトシャドウ、手描き 256×256 テクスチャ＋自動ノーマルマップ生成、揺れる樹冠、水中コースティクスを実装。
  - 24 音 48 kHz オーケストラ音源＋ステレオホールリバーブ、エリア別ライトモチーフ、効果音合成（`lt.bgm_theme(...)`、`lt.sfx_play(...)`）を搭載。
  - Web・macOS・iOS・Android 全環境でキーボード＋マウス＋ゲームパッド＋タッチ操作に完全対応。
- **エージェントファースト開発基盤:**
  - **3 ペイン Web Agentic Studio**（`play.famemu.aulenor.com/studio`）：マルチファイル管理、12 種の 3DS プロップパレット、120 フレーム WASM 自動監査、1 クリックのスクショ／カバー撮影、Context Pack 書き出し、JSON パッチ適用。
  - **ネイティブ macOS Agentic Studio**：SwiftUI 製 3 ペイン Studio を macOS 版 Famemu に統合（`⌘R` ネイティブ実行、CRC-32 `LANTPKG1` 生成、Steam 準拠直接公開）。
  - **Steam 準拠公開チェックリスト**：`play.famemu.aulenor.com` および `famemu` CLI（`--cover`、`--shot`、`--tags`、`--rating`、`--version`、`fmk_live_...` API キー）。
  - **公式 7 タイトルを全面刷新**：描き下ろし 16:9 Steam カバーアートと高精細ゲームプレイギャラリーを搭載（`Vale of Embers 3.5`、`Kora Night 2.0`、`Rocket Rush 32/16/8`、`BitLab 8080 2.0`、`WickLab 3D 2.0`）。
- **書籍『Wick プログラミング言語』（バージョン 0.7 PDF ＆ オンライン版 — 英語・日本語）:**
  - 正本 LaTeX 原稿および PDF（`wick-book.pdf`・`wick-book-ja.pdf`）をバージョン 0.3 から **バージョン 0.7** へ全面改訂。新章 **第10章**（3DS 級 3D、物理、オーケストラ音源）と **第11章**（エージェント開発とマルチプラットフォーム公開）、改訂版文法・早見表付録を収録。

---

## Wick 0.6 / Lantern 1.1 — 2026 年 12 月 26 日 { #wick-06-lantern-11 }

**絵画調 3DS フィールド・36° 見下ろしカメラ ＆ アセット同梱**

- 3DS 風 36° 斜めカメラ、4 テクスチャ地形スプラッティング、多層樹冠オーク、石造りコテージ、羊皮紙ミニマップ HUD を追加。
- ブラウザ内で `.bmp`・`.obj`・`.wav` アセットを `.lant` カートリッジへ CRC-32 付きで同梱可能に。
- 3 エリア構成の 3DS アクションアドベンチャー『Vale of Embers』を公開。
- EN / JA Wick Book の全コード例に 1 クリック実行ボタン（`#wick=` ゼロサーバー共有リンク）を追加。

---

## Wick 0.5 / Lantern 1.0 — 2026 年 12 月 25 日 { #wick-05-lantern-10 }

**WebGL2 3D ハードウェアバックエンド ＆ 統合ストア**

- 400×240 ソフトウェアラスタライザに加え、Lantern 1.0 WebGL2 3D バックエンドを搭載。
- Ember 8/16/32 カートリッジ向けにロールバック対応 2 人対戦 WebRTC ネットプレイを実装。
- `play.famemu.aulenor.com` を Cloudflare Workers＋KV＋Aulenor 統合 SSO（`auth.aulenor.com`）で稼働開始。

---

## Wick 0.4 / Lantern 0.9 — 2026 年 10 月 17 日 { #wick-04-lantern-09 }

**接地スプライト・マウス入力 ＆ フレームテレメトリ**

- 接地スプライト座標、人間縮尺の絵画調 2D シーン補助、マウス入力、エージェント検証向けフレームテレメトリを追加。
- 詳細は [Lantern の接地スプライトとフレームテレメトリ](blog/2026-10-17-agentic-2d-primitives.md) を参照。

---

## Wick 0.3 / Lantern 0.8 — 2026 年 10 月 6 日 { #wick-03-lantern-08 }

**ビット・バイト・ワード演算**

- `0x` / `0b` リテラル、検査付き `bit_*` 関数、`u8` / `u16` ラップ、`hex` / `bin` 書式関数、および `Bit Lab` を公開。
- 詳細は [Wick 0.3: ビットを使って作る](blog/2026-10-06-release-0.3.md) を参照。

---

## Wick 0.2 — 2026 年 7 月 14 日 { #wick-02 }

**レコード・オプショナル ＆ ストアの安全性**

- 型付き `record`、明示的なオプショナル（`T?` / `??`）、フレーム境界ガベージコレクションを導入。
- 詳細は [Wick 0.2 — リリースノート](blog/2026-07-14-release-0.2.md) を参照。
