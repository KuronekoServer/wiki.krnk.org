---
title: "ダッシュボードの使い方"
description: "Nyan Streaming ダッシュボードの画面構成と、目的別の操作ガイド"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 8
---

:::note
**Nyan Streaming Japan では、配信の録画とファイルのアップロード機能を利用できません。** このページの録画・メディア関連の説明は、対応する Nyan Streaming の機能についてのものです。
:::

:::note
Nyan Streaming の無料サーバー `free.nyst.live` はダッシュボードへの登録なしで利用できます。Nyan Streaming の管理画面は [dash.nyst.live](https://dash.nyst.live/)、Nyan Streaming Japan の管理画面は [dash.jp.nyst.live](https://dash.jp.nyst.live/) です。サービスと契約に合う配信・視聴 URL を確認してください。
:::

初めて使うときは[入門ガイド](/services/streaming-service/nyan-streaming/getting-started/)に沿って規約に同意し、配信先を設定します。

:::note
設定と利用状況は**組織（チーム）単位**です。ログイン後、画面左上で操作対象のチームを選択してください。
:::

トップ画面では配信数、同時視聴者数、キー数、サーバーの稼働状況、最近の操作を確認できます。ストレージ対応時は使用量も表示されます。

:::note
画像は Enterprise 組織の例です。利用上限や容量は契約によって異なり、稼働台数やリージョン数は変動します。
:::

**Nyan Streaming**

![配信数、使用ストレージ、稼働状況、最近の操作が並ぶダッシュボード](/images/nyan-streaming/dashboard/overview.png)

**Nyan Streaming Japan**

![組織メニューに楽曲利用申請がある Japan のダッシュボード](/images/nyan-streaming/dashboard/overview-japan.png)

## 目的別ガイド

| やりたいこと                           | ページ                                         |
| -------------------------------------- | ---------------------------------------------- |
| 配信キーと配信・視聴 URL を管理する | [ストリームキー](/services/streaming-service/nyan-streaming/dashboard/stream-keys/) |
| 配信音声を試聴・調整する | [ライブミキサー](/services/streaming-service/nyan-streaming/live-mixer/) |
| クラウド録画を探して保存する | [録画](/services/streaming-service/nyan-streaming/dashboard/archives/) |
| CDN で配信するファイルを管理する | [メディア](/services/streaming-service/nyan-streaming/dashboard/media/) |
| 視聴者数と配信品質を確認する | [分析](/services/streaming-service/nyan-streaming/dashboard/analytics/) |
| 認証・設定変更などの操作履歴を調べる | [アクティビティ](/services/streaming-service/nyan-streaming/dashboard/activity/) |
| 配信ノードのオンライン状況を確認する | [サーバー稼働状況](/services/streaming-service/nyan-streaming/dashboard/servers/) |
| Nyan Streaming Japan · JASRAC / NexTone 管理楽曲を報告する | [楽曲利用申請](/services/streaming-service/nyan-streaming/dashboard/music-reports/) |
| メンバーの招待と権限を管理する | [ユーザー](/services/streaming-service/nyan-streaming/dashboard/users/) |
| 組織・請求・通知・セキュリティを変える | [設定](/services/streaming-service/nyan-streaming/dashboard/settings/) |

## マルチビュー

![マルチビューの全体の再生方式と各映像の再生方式・固定ボタン](/images/nyan-streaming/dashboard/multiview.png)

1. 組織を選んで **マルチビュー** を開くと、複数のキーの映像と配信状態をまとめて確認できます。
2. **全体の再生方式** は **自動**、WebRTC、MoQ（ベータ）、HLS から選びます。自動では利用可能な方式を WebRTC → MoQ → HLS の順に試します。B フレームがある場合は WebRTC を除きます。
3. 各映像の **再生方式** で個別に変更し、**全体に従う** で戻します。音量・ミュートも個別に操作できます。再生枠や帯域に空きがないときは、音声をオンにした映像や **固定** した映像が優先されます。

## 通知

ベルから通知一覧を開き、すべての通知と未読を切り替えたり、一括で既読にしたりできます。受信先は **設定 → 通知** で選びます。

## 関連ページ

- [入門ガイド](/services/streaming-service/nyan-streaming/getting-started/)
- [配信方法](/services/streaming-service/nyan-streaming/streaming-methods/)
- [プラン・制限・ポリシー](/services/streaming-service/nyan-streaming/plans-and-limits/)
- [トラブルシューティング](/services/streaming-service/nyan-streaming/troubleshooting/)
