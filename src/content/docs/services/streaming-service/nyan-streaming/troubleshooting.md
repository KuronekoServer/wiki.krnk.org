---
title: "トラブルシューティング"
description: "配信・視聴の問題と、ビットレート・24時間・規約違反による制限の対処方法"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 9
---

:::note
**Nyan Streaming Japan では、配信の録画とファイルのアップロード機能を利用できません。** このページの録画・メディア関連の説明は、対応する Nyan Streaming の機能についてのものです。
:::

# トラブルシューティング

まず、ダッシュボードのストリームキー一覧とキー詳細を開き、キーの状態、入力ビットレート、選択中のノード／リージョン、制限バナーを確認してください。

## 症状から確認する

| 症状                          | 最初に確認すること                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------------- |
| 配信を開始できない            | RTMP URL と配信用シークレット、ノードの稼働状態、キーの制限バナー                           |
| 映像が出ない                  | 映像コーデックが H.264 (AVC) か                                                             |
| 音声が出ない | [音声形式](/services/streaming-service/nyan-streaming/codecs/)を確認。WebRTC は Opus、RTMP の PCM 入力は `pcm_s16le`、RTSP は `pcm_s16be` |
| SRT がつながらない | Caller、UDP 9000、MPEG-TS と配信・視聴 URL の取り違えを確認 |
| MoQ（ベータ） が再生できない | WebRTC または HLS に切り替える |
| RTSP 配信を開始できない       | プロバイダーがポート 554 または RTSP 通信を制限していないか                                 |
| ブラウザで HLS を再生できない | URL が `.m3u8` か、Safari 以外では hls.js 対応プレイヤーを利用しているか                    |
| VRChat で再生できない         | AVPro 対応プレイヤーか、RTSP / RTSPT URL を使っているか、Stream Mode / Low Latency が有効か |
| VRChat の Public だけ再生不可 | [ワールドの許可ドメイン](/services/streaming-service/nyan-streaming/vrchat-world-domains/)と `Allow Untrusted URLs` |
| 遅延が大きい                  | HLS ではなく RTSP または WebRTC (WHEP) を利用できるか                                       |
| 配信が途中で切れた            | ビットレート、24時間連続配信、規約違反の制限バナーや通知                                    |

## RTSP 配信だけ開始できない

配信 URL とポート 554 の通信可否を確認します。RTSP を利用できない場合は RTMP（AAC）または WHIP（Opus）を試します。

## 制限画面が表示された

ビットレート、24時間連続配信、利用規約違反で配信が停止されると、通常の配信内容の代わりに理由別の警告画面が視聴者へ表示されます。ダッシュボードのキー一覧には理由が表示され、自動解除される制限には解除予定時刻も表示されます。

:::note
登録不要の `free.nyst.live` では配信名単位で自動解除されます。入力 3,000 kbps を 10 分連続で超えると 1 時間、24 時間連続配信すると 3 時間停止します。以下は組織のキーを使う場合です。
:::

### 24時間以上の連続配信

制限対象のノードで 24 時間連続配信すると、組織の全キーが 3 時間停止し、自動解除されます。

![24時間以上の連続配信による制限画面（日本語）](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-en.png)

**対処方法**

1. ダッシュボードで解除予定時刻を確認します。
2. 解除までは配信を再開できません。
3. 解除後に新しいセッションとして配信を開始します。
4. 長時間配信の条件は、利用するサービスのダッシュボードまたは[お問い合わせ](https://krnk.org/contact/)で確認してください。

### 入力ビットレート上限の超過

組織合計の超過中に 10 分連続で配信したキーのうち、開始が新しいものから順に切断され、各キーが 1 時間停止します。直近 30 日間で 3 件に達すると組織全体が 24 時間停止します。いずれも自動解除です。

![入力ビットレート上限の超過による制限画面（日本語）](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-en.png)

**対処方法**

1. 同時配信しているすべてのエンコーダの映像・音声ビットレートを合計します。
2. 各配信のビットレートを下げるか、不要な同時配信を終了し、組織合計を上限以内にします。
3. ダッシュボードで停止対象キーの解除予定時刻を確認します。
4. 解除後に再接続します。必要に応じて[ビットレートを追加](/services/streaming-service/nyan-streaming/plans-and-limits/)します。

### その他の利用規約違反

規約違反の停止対象は、指定されたキー、組織の全キー、または対象ユーザーがオーナーの組織の全キーです。自動解除はありません。通知の条項を確認し、違反内容を是正して[お問い合わせ](https://krnk.org/contact/)ください。

![利用規約違反による制限画面（日本語）](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-en.png)

[Nyan Streaming](https://nyst.live/terms/) / [Nyan Streaming Japan](https://jp.nyst.live/terms/)

## その他の上限

### 同時視聴者数

組織全体の同時視聴者数がプラン上限に達すると、新しい視聴者の接続が拒否されます。すでに視聴中の接続は継続します。上限を空けるか、プラン／視聴者アドオンを変更してください。

### ストレージ容量

組織のストレージ上限に達すると、録画は自動停止します。配信自体は継続し、停止時点までの録画はアップロードされます。不要なアーカイブやメディアを削除するか、容量を追加してください。

### 地域制限

[対応地域](/services/streaming-service/nyan-streaming/nodes/)と実際に使用している視聴 URL を確認します。日本の拠点でも海外から視聴できる場合があります。

## お問い合わせ時に添える情報

- 組織名とストリームキーの**表示名**（配信用シークレットは送らないでください）
- 発生時刻とタイムゾーン
- 利用したノード／リージョンとプロトコル（RTMP / RTSP / HLS / WebRTC）
- ダッシュボードに表示されたエラーまたは制限理由
- OBS の統計・ログを添える場合は、配信用シークレットや個人情報を削除したもの

## 関連ページ

- [ノードの選び方](/services/streaming-service/nyan-streaming/nodes/)
- [入門ガイド](/services/streaming-service/nyan-streaming/getting-started/)
- [対応コーデック一覧](/services/streaming-service/nyan-streaming/codecs/)
- [プラン・制限・ポリシー](/services/streaming-service/nyan-streaming/plans-and-limits/)
- [ダッシュボードの使い方](/services/streaming-service/nyan-streaming/dashboard/)
