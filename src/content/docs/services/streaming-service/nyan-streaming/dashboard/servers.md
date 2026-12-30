---
title: "サーバー稼働状況"
description: "リージョン・配信ノード別のオンライン状態と確認方法"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 6
---

**サーバー稼働状況** では各ノードの **メンテナンス中** 表示を確認できます。リージョン内にオンラインのノードがあれば、地域全体はオンラインです。オンラインのノードがなく、メンテナンス中のノードがある場合は地域も **メンテナンス中** になります。

![サーバー稼働状況の地域別カードと更新ボタン](/images/nyan-streaming/dashboard/servers.png)

## 表示の見方

上部に稼働台数、総台数、リージョン数、最終更新時刻が表示されます。非公開のノードは個別に表示されないため、一覧の件数と総台数が異なることがあります。

**更新**を押すと最新の状態を再取得します。APIへ接続できない場合や登録サーバーがない場合は、画面にその状態が表示されます。

## ノードの選び方

キー詳細の **配信の準備** でサーバー URL とストリームキーを確認します。接続先を変えるには **ほかの地域・プロトコル** を開きます。 [サービスとノードの選び方](/services/streaming-service/nyan-streaming/nodes/)

## 配信前・障害時の確認

1. 配信に使うリージョンがオンラインか確認します。
2. オフラインの場合は再読み込みし、[KuronekoServer Status](https://status.krnk.org/)も確認します。
3. 利用可能な別リージョンがある場合は、そのリージョンの配信 URL をOBSなどへ設定します。
4. 配信開始後は[分析](/services/streaming-service/nyan-streaming/dashboard/analytics/)でインジェストが届いているか確認します。

:::note
ダッシュボード上で表示・選択したノードだけで接続先が固定されるわけではありません。実際の接続先は、配信ソフトへ入力した URL で決まります。
:::

## 関連ページ

- [ノードの選び方](/services/streaming-service/nyan-streaming/nodes/)
- [配信方法](/services/streaming-service/nyan-streaming/streaming-methods/)
- [分析](/services/streaming-service/nyan-streaming/dashboard/analytics/)
- [トラブルシューティング](/services/streaming-service/nyan-streaming/troubleshooting/)
