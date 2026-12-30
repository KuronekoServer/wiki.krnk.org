---
title: "録画"
description: "クラウド録画の検索、再生、共有、ダウンロード、名前変更、削除"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 2
---

:::note
**Nyan Streaming Japan では、配信の録画とファイルのアップロード機能を利用できません。** このページの録画・メディア関連の説明は、対応する Nyan Streaming の機能についてのものです。
:::

**録画** で組織の録画を検索・再生できます。

![録画の総数、総時間、平均時間と録画の検索欄](/images/nyan-streaming/dashboard/archives.png)

## 録画に対応しているノード

:::note
Nyan Streaming の Standard・Pro、または録画を含む Enterprise 契約で、録画対応ノードと空き容量が必要です。
:::

## 録画を作成する

1. **ストリームキー**から対象のキーを開きます。
2. **録画 → 録画: 有効**
3. 配信を開始します。
4. 配信終了後、処理が終わったら **録画** で確認します。

録画と[メディア](/services/streaming-service/nyan-streaming/dashboard/media/)は組織の[保存容量](/services/streaming-service/nyan-streaming/plans-and-limits/)を共有します。

## 画面上部の集計

| 項目               | 意味                                   |
| ------------------ | -------------------------------------- |
| **録画の総数** | 録画されたセッションの件数 |
| **総時間**         | すべての録画時間の合計                 |
| **平均時間**       | セッションあたりの平均録画時間       |

期間は**すべて / 過去7日間 / 過去30日間 / 過去90日間**から選べます。検索欄では録画名またはストリームキー名で絞り込めます。

## 録画の操作

各行の操作メニューから、別タブでの視聴、ダウンロード、直リンクのコピー、名前変更、削除を実行できます。複数行を選択すると一括ダウンロードまたは一括削除ができ、**すべてエクスポート** では選択期間の録画一覧を JSON で保存します。

名前変更は一覧・視聴ページの表示名とダウンロード時のファイル名に反映されますが、直リンク URL は変わりません。

:::caution
削除した録画は元に戻せません。必要な録画は先にダウンロードし、対象のタイトルと開始時刻を確認してから削除してください。
:::

## 表示されない場合

- 録画を有効にしたストリームキーで配信したか確認します。
- 録画対応ノードか確認します。処理中は完了を待ちます。**途中で停止した録画** と表示された場合は、停止理由と再生できる範囲を確認します。
- 組織ストレージが上限に達していないか、[メディア](/services/streaming-service/nyan-streaming/dashboard/media/)で確認します。
- 画面左上で正しいチームを選択しているか確認します。

## 関連ページ

- [ストリームキー](/services/streaming-service/nyan-streaming/dashboard/stream-keys/)
- [メディア](/services/streaming-service/nyan-streaming/dashboard/media/)
- [プラン・制限](/services/streaming-service/nyan-streaming/plans-and-limits/)
