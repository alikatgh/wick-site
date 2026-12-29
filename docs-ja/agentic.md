# エージェントファーストの Wick 0.7 { #agentic-first-wick-07 }

小さなゲームを作り、ローカル検証と公開計画を確認するところから始めます。エージェントに公開キーは不要です。ゲームと掲載内容を確認したクリエイターが公開を決めます。

## 作業を始める前に { #why-wick-for-agents }

Node.js 20 以上を使い、空のフォルダで始めます。runtime コマンドは CLI に記録されたハッシュと照合します。検証に失敗した場合は中止してください。一般公開と API キーの新規発行は一時停止中です。

`my-quest/main.wick` を編集して再検証し、計画の掲載情報・ファイル・画像とカートリッジのハッシュ・ランタイム・digest を確認します。`plan` はキー不要のローカル処理で、公開しません。120 フレームの自動検証に加え、実際のプレイと画像の確認が必要です。

## エージェント向け機械可読リファレンス { #machine-readable-specs }

- [Lantern CLI](https://play.famemu.aulenor.com/sdk/famemu.mjs)
- [Studio](https://play.famemu.aulenor.com/studio)
- [Developer Portal](https://play.famemu.aulenor.com/developers)
- [Machine-readable engine spec](https://play.famemu.aulenor.com/llms.txt)
- [Capabilities](https://play.famemu.aulenor.com/api/spec)

## エージェント CLI ワークフロー（`famemu`） { #agentic-cli-loop }

```bash
mkdir -p tools/famemu-cli
curl -fsS https://play.famemu.aulenor.com/sdk/famemu.mjs -o tools/famemu-cli/famemu.mjs
node tools/famemu-cli/famemu.mjs runtime
node tools/famemu-cli/famemu.mjs init my-quest --template 3ds-zelda
node tools/famemu-cli/famemu.mjs check my-quest --json
node tools/famemu-cli/famemu.mjs plan my-quest --json
```

ここでクリエイターの承認を待ちます。実行権限や API キーは公開の承認ではありません。`FAMEMU_API_KEY` はクリエイター管理の信頼できる公開環境だけで注入します。確認後、同じ CLI から `publish my-quest --approve <確認済み計画のdigest>` を、計画と同じランタイム・掲載オプションで実行します。変更後は再確認が必要です。キーをコマンド、チャット、プロジェクト、エージェント用情報、ブラウザー保存領域に含めないでください。

## Studio で変更を確認する

[Studio](https://play.famemu.aulenor.com/studio) で編集、プレビュー、画像撮影を行います。変更前に保存して、提案された差分を確認してください。動作をテストし、カートリッジを書き出します。

## 公開を再開した後の手順

[開発者ポータル](https://play.famemu.aulenor.com/developers)で既存の [Aulenor SSO](https://auth.aulenor.com/) にサインインします。キー管理とブラウザー公開には認証が必須です。匿名 Studio ワークスペースは公開できません。既定の権限は `publish`。`manage` / `analytics` は必要時のみ付与し、不要なキーは失効させます。一度だけ表示されるキーは個人のシークレット管理に保管し、エージェントに渡さないでください。任意の [2FA と復旧コード](https://auth.aulenor.com/security?return_to=https%3A%2F%2Fplay.famemu.aulenor.com%2Fdevelopers) は Aulenor で管理できます。

`POST /api/publish` は検証済み Aulenor セッションまたは `publish` 権限の Bearer が必要です。ブラウザーのセッション書き込みは同一オリジン必須、キー管理は SSO 必須です。上限はカートリッジ 4 MiB、画像 1500 KiB、スクリーンショット 4 枚。承認済み公開の成功後に、返されたストアページ・プレイリンク・カタログを確認してください。

16:9 カバー、プレイ画面 1〜4 枚、正確なタイトル・説明・ジャンル・タグ・レーティング・バージョンを用意します。CLI は `--cover ./cover.png --shot ./shot1.png,./shot2.png` のようにカンマ区切りで指定します（`--shot` の繰り返しではありません）。計画と公開に同じオプションを指定してください。
