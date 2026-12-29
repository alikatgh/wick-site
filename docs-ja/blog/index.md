# Wick ブログ { #the-wick-blog }

- [Wick 0.8 ＆ Lantern 1.3/1.4：本物の 3D モーションコア、24 ボーン GPU スキニング ＆ ポータブル C++ 拡張](2026-12-29-wick-0.8-motion-and-cpp-extensions.md) — 2026-12-29
- [Wick 0.7 / Lantern 1.2：ゲーム制作の反復を、もっと確かに](2026-12-29-studio-workflow.md) — 2026-12-29

- [Wick 0.7 ＆ Lantern 1.2：3DS クラスの世界、エージェント統合スタジオ、Steam 準拠の公開基盤](2026-12-27-wick-0.7-agentic-3ds.md) — 2026 年 12 月 27 日
- [Lanternの接地スプライトとフレームテレメトリ](2026-10-17-agentic-2d-primitives.md) — 2026 年 10 月 17 日
- [絵画調の2Dシーンで人物に合う縮尺とマウス入力を扱う](2026-10-16-nyurgun-playable-world.md) — 2026 年 10 月 16 日
- [Nyurgun 0.4.16：メニュー、旅の手帳、決闘を読み取りやすく](2026-10-15-nyurgun-menu-and-duel.md) — 2026 年 10 月 15 日
- [Nyurgun 0.4.15：5 つの絵画調の世界と読み取りやすい戦闘](2026-10-15-nyurgun-five-painted-worlds.md) — 2026 年 10 月 15 日
- [Nyurgun：Wick で描く世界、人物、物語](2026-10-12-nyurgun-painted-worlds.md) — 2026 年 10 月 12 日
- [Wick 0.3: ビットを使って作る](2026-10-06-release-0.3.md) — 2026 年 10 月 6 日


設計ノート、リリース記事、言語の判断の根拠を記録します。
Go における [Go ブログ](https://go.dev/blog/)と同じ役割です。宣伝文句ではなく、
言語が今の姿になった*理由*を長く残す公開記録です。

Wick は、実際のゲームで機能が必要になったときだけ成長します。
以下の記事は、その歴史です。

## 記事 { #posts }

| 日付 | タイトル |
|---|---|
| 2026-12-29 | [Wick 0.8 ＆ Lantern 1.3/1.4：本物の 3D モーションコア、24 ボーン GPU スキニング ＆ ポータブル C++ 拡張](2026-12-29-wick-0.8-motion-and-cpp-extensions.md) |
| 2026-12-27 | [Wick 0.7 ＆ Lantern 1.2：3DS クラスの世界、エージェント統合スタジオ、Steam 準拠の公開基盤](2026-12-27-wick-0.7-agentic-3ds.md) |
| 2026-10-17 | [Lanternの接地スプライトとフレームテレメトリ](2026-10-17-agentic-2d-primitives.md) |
| 2026-10-06 | [Wick 0.3: ビットを使って作る](2026-10-06-release-0.3.md) |
| 2026-07-14 | [Wick 0.2 — リリースノート](2026-07-14-release-0.2.md) |
| 2026-07-14 | [レコードの採用](2026-07-14-admitting-records.md) |
| 2026-07-14 | [ストアの安全性は言語の性質](2026-07-14-store-safety.md) |
| 2026-07-14 | [小さな言語をどうテストするか](2026-07-14-how-we-test.md) |
| 2026-07-14 | [オプショナルを採用した理由（実際のクラッシュ）](2026-07-14-why-optionals.md) |
| 2026-07-14 | [Wick ブログへようこそ](2026-07-14-welcome.md) |

## あわせて読む { #also-read }

- [言語の概要](../index.md)
- [エージェントファーストの Wick 0.7 ガイド](../agentic.md)
- [完全な変更履歴（0.2 → 0.7）](../changelog.md)
- [機能台帳と制限](../limits.md)
- エンジンの[変更履歴](https://github.com/alikatgh/lantern/blob/main/CHANGELOG.md)
- エンジンの [WICK.md](https://github.com/alikatgh/lantern/blob/main/docs/WICK.md)（リポジトリ内の正本）

## 言語の変更を提案するには { #how-to-propose-a-language-change }

1. 公開済み、または開発中の Lantern のゲームで、**問題になっているコード**を示してください。
2. 事前処理による回避策（オフライン生成、並列リストなど）が、もはや無理のない方法ではないことを示してください。
3. 困りごとを解消する最小限の機能を提案してください。「X と同じ機能が欲しい」ではありません。
4. 採用されたら、**言語、テスト、ドキュメント、このブログ**を 1 つの変更として反映してください。

手順はこれだけです。ロードマップを決める委員会はありません。
