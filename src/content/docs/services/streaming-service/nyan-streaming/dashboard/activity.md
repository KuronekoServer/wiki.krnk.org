---
title: "アクティビティ"
description: "認証、ストリームキー、請求、チーム変更などの監査ログ"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 5
---

**アクティビティ**は、組織内のユーザー操作とシステムイベントを追跡する監査画面です。

![アクティビティの集計、ログ検索、エクスポートボタン](/images/nyan-streaming/dashboard/activity.png)

## 集計カード

**過去24時間** は直近の総件数です。ほかのカードは取得したログから、認証失敗、キーの作成・削除、メンバーの招待・削除をそれぞれ集計します。

## 記録される主なイベント

- ログイン成功・失敗、ログアウト、登録、KRNK ID でのログイン・連携、初期設定完了
- ストリームキーの作成、更新、削除、再生成
- 番組送出の切り替え、再配信先の追加・削除、録画の名前変更・ダウンロード・削除（録画対応時）
- APIキーの作成・失効、通知テスト
- プランのアップグレード・ダウングレード
- メンバーの招待・削除・ロール変更、設定変更

## ログを調べる

検索欄でイベントの説明を絞り込みます。各行にはイベント、実行者、日時、取得できた場合のIPアドレスが表示され、操作メニューから詳細を開いたりレビュー済みにしたりできます。

**すべてエクスポート** を押すと取得済みのログを CSV で保存できます。行を選択して書き出すこともできます。削除権限がある場合は選択したログを削除できます。

:::caution
監査ログを削除すると調査に使えなくなります。通常はエクスポートして保管してから削除してください。
:::

## 不審な操作を見つけた場合

1. イベントの実行者、日時、IPアドレス、対象を記録します。
2. [分析](/services/streaming-service/nyan-streaming/dashboard/analytics/)の認証ログと時刻を照合します。
3. キー漏えいが疑われる場合は[ストリームキー](/services/streaming-service/nyan-streaming/dashboard/stream-keys/)を再生成します。
4. 不要なセッションやメンバーを[設定](/services/streaming-service/nyan-streaming/dashboard/settings/)と[ユーザー](/services/streaming-service/nyan-streaming/dashboard/users/)で見直します。

## 関連ページ

- [分析](/services/streaming-service/nyan-streaming/dashboard/analytics/)
- [ユーザー](/services/streaming-service/nyan-streaming/dashboard/users/)
- [設定](/services/streaming-service/nyan-streaming/dashboard/settings/)
