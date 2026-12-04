# think-dinner

冷蔵庫にある食材を入力すると、AIが献立を提案するWebツール。今ある食材だけでなく「これを買い足せばこのメニューも作れます」という提案も出す。

- 公開URL：https://think-dinner.vercel.app
- 企画の背景・設計：[docs/design-spec.md](docs/design-spec.md)

## 特徴

- 冷蔵庫にある食材を登録・管理（自分と彼女で共有）
- 苦手な食材（NG食材）を登録して、AIの提案から除外できる
- AIが6品目の献立を提案（今の食材で作れる3品目／買い足せば作れる3品目に分けて表示）
- 使用するAIモデルを切り替えられる（OpenRouter経由）
- AIの窓口に、入力の上限と回数の制限（VercelのWAF）を付けて、知らない人に利用料を使われないようにしている

## 技術スタック

| 層                   | 技術 |
| -------------------- | ---- |
| フロントエンド       | Next.js, shadcn/ui |
| バックエンド         | Next.js API Routes |
| DB                   | Supabase |
| AI/LLM               | OpenRouter |
| インフラ・デプロイ先 | Vercel（mainへのマージで自動公開） |
| CI/CD・テスト        | GitHub Actions（PRとmainへのpushで、資料のリンク切れ・依存パッケージの脆弱性・lint・ビルドを確かめる。テストはまだ無い） |
| 運用                 | Dependabot、GitHubの秘密の値のスキャン、PRのレビューはClaude（claude-code-action） |

## 構成

- 直下 — アプリ本体のコード（Next.js）
- `docs/` — 企画・設計書・タスク
- `.github/` — CI・Dependabot・PRのレビューの設定、PRのテンプレート

## 開発について

開発の決まり（AIエージェント向け）は[AGENTS.md](AGENTS.md)。
