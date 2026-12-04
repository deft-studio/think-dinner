# think-dinner — 実装タスク

各タスクの完了条件は、`/goal`にそのままコピペして使う。終わったタスクは見出し1行＋PRのリンクに縮め、完了条件の全文はPRの本文に残す（タスク3bまでの全文は、PRの本文ではなくこのファイルのgitの履歴に残っている）。

## タスク一覧

### 1a. ローカル環境構築＋Supabase接続確認✅[#1](https://github.com/deft-studio/think-dinner/pull/1)
### 1b. Vercelへの初回デプロイ確認✅[#2](https://github.com/deft-studio/think-dinner/pull/2)
### 2. 冷蔵庫リスト管理・NG食材登録の実装✅[#3](https://github.com/deft-studio/think-dinner/pull/3)
### 3a. OpenRouter疎通確認✅[#4](https://github.com/deft-studio/think-dinner/pull/4)
### 3b. AI提案機能の本実装✅[#5](https://github.com/deft-studio/think-dinner/pull/5)

### 4. 履歴機能の実装

- 完了条件（/goal用）：
  > `feature/history`ブランチを作成し、結果画面の各メニュー詳細に「これを作った」ボタンを設置し、押すと日付とメニュー名がSupabaseの`history`テーブルに保存されるようにする。履歴画面で保存された記録が日付の新しい順に一覧表示されることを実装する。lint・ビルドが通ることを終了コードで確認する。PRを作ったら、PRに付くClaudeのレビューの指摘のうち、正しさと要件に関わるものを直す。`AGENTS.md`の「いつ何を直すか」に沿って資料を直す。PRの本文には、この完了条件の全文と、直した資料を書く。Vercelのプレビュー用のURLに公開されたら、PRを作成し、けいとさんに「これを作った」を押した後に履歴画面にその記録が表示されることの確認の手順を報告して終了する。最大15ターンで完了しない場合は、途中経過を報告して停止する。けいとさんの操作や許可が必要で進めなくなった場合は、必要な操作を報告して停止する。

### 5. CI設定✅[#27](https://github.com/deft-studio/think-dinner/pull/27)

### 6. CD設定（作らない。理由は`docs/design-spec.md`の技術選定）✅[#2](https://github.com/deft-studio/think-dinner/pull/2)

### 7. AIの窓口（`/api/suggest`）の守り✅[#33](https://github.com/deft-studio/think-dinner/pull/33)

### 8. 運用の資料をそろえる

新しい形に移した時（A-00の6回目）に、資料の置き場所だけ移し、中身はあと回しにした。

- 完了条件（/goal用）：
  > `docs/new-docs`ブランチを作成し、次の資料を`_infra/templates/`のテンプレートの構成で書く：①`docs/design-spec.md`に権限の表（誰が何を読めるか・書けるか）・何が起きうるか・運用の目標（何分で気づくか・どこまで戻すか・バックアップの取り方）を足し、図を今の作り（食材はブラウザからSupabaseに直接読み書きしている）に合わせる ②`docs/decisions/`に、後から変えるのが大変な判断（Vercel・Supabase・OpenRouter・ログインを持たないこと）を記録する ③公開しているので`docs/runbook.md`を作る ④自分以外（彼女）も使い、外部のAIに入力を送るので`docs/legal-review.md`を作る。資料に書いたことがコードと食い違っていないかを確かめる。`AGENTS.md`の資料の表に、作った資料を足す。PRの本文には、この完了条件の全文と、直した資料を書く。確認できたらPRを作成して終了する。最大15ターンで完了しない場合は、途中経過を報告して停止する。けいとさんの操作や許可が必要で進めなくなった場合は、必要な操作を報告して停止する。

### 9. DependabotのPRの片付け✅[#31](https://github.com/deft-studio/think-dinner/pull/31)

## 確かめること・後でやること

- 結果タブのカードが細い（ページ幅`max-w-xl`、Figmaは832px）
- TypeScript 7は、lintの道具（typescript-eslint）が対応してから上げる（DependabotのPR #11は、CIのlintで失敗したため閉じた）
- READMEの「デモ・スクリーンショット」「開発について」「苦労した点」は、実装が進んでから書く

### 将来やるかもしれないこと（企画書の「将来構想」から移した）

- **LINE連携**：彼女と共有しているLINEの買い物リストの内容を、think-dinnerの「買うものリスト」に自動反映する。技術的にはLINE公式アカウント（Bot）を作ってグループに参加させれば実現可能だが、過去のトーク履歴は読めず、新しくBotを招待する必要がある。
- **メニュー画像生成**：提案するメニューごとに、AIで画像を生成して見せる。
