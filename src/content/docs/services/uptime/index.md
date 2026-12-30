---
title: KuronekoServer Uptime
description: Web サイトやサーバーを監視し、障害を通知するサービスです。
---

KuronekoServer Uptime は Web サイトやサーバーの稼働状況を監視し、障害や復旧を知らせるサービスです。

[公式サイト](https://uptime.krnk.org/) · [ダッシュボード](https://dash.uptime.krnk.org/) · [API リファレンス](/services/uptime/api/)

- **監視** — HTTP、TCP、DNS、Ping で疎通を確認します。定期ジョブのハートビートや、エージェントによるサーバー監視にも対応しています。
- **通知** — メール、Discord、Slack、Webhook などで障害や復旧を知らせます。
- **ステータスページ** — 利用者に稼働状況や障害、メンテナンスの予定を公開できます。

## API キーの作成 <span id="api-key"></span>

1. ダッシュボードで対象の組織を開き、**組織 → 開発者 → API キー** に進みます。
2. **API キーを作成**を押し、名前を入力します。**スコープ**で必要な権限を選んで **作成**を押します。
3. **API キーをコピー**でキーを保存します。キーは一度だけ表示されます。
