---
title: "配信方法（取り込み）"
description: "RTMP / RTSP / WHIP / SRT (MPEG-TS) · OBS · ブラウザ配信"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 4
---

:::note
Nyan Streaming の無料サーバー `free.nyst.live` はダッシュボードへの登録なしで利用できます。Nyan Streaming の管理画面は [dash.nyst.live](https://dash.nyst.live/)、Nyan Streaming Japan の管理画面は [dash.jp.nyst.live](https://dash.jp.nyst.live/) です。サービスと契約に合う配信・視聴 URL を確認してください。
:::

# 配信方法（取り込み）

WebRTC で視聴する場合は、OBS の H.264 で **B フレームを 0、キーフレーム間隔を 1 秒**にします。映像 1,000～1,500 kbps を目安に始め、音声を含む入力合計を上限以内に収めます。

## 配信アドレスとストリームキーの確認

**ストリームキー** でキーを開き、**配信の準備 → ほかの地域・プロトコル** から **配信サーバー** に移動します。以下は既定ポートの例です。`HOST` は方式ごとの接続先に置き換え、画面の URL を優先してください。

サービスと接続先は[ノードの選び方](/services/streaming-service/nyan-streaming/nodes/)を確認してください。

:::caution
配信用シークレットを共有しないでください。漏えいしたらキーを再生成し、配信ソフトの設定を更新してください。
:::

## RTMP（OBS など）

一般的な配信ソフト（OBS Studio など）からの配信に対応しています。

- OBS → RTMP (`1935/TCP`) → `rtmp://HOST/live`
- H.264 + AAC / `pcm_s16le`

`live` はアプリ名の例です。OBS のストリームキー欄に配信用シークレットを別途貼り付けます。登録不要の [Free ツール](https://nyst.live/tools/) では `rtmp://free.nyst.live/live` と配信名を使います。

OBS をかんたんに低遅延設定にできるプロファイルを配布しています。[低遅延 OBS プロファイル](/services/streaming-service/nyan-streaming/obs-profile/) をご利用ください。

## WebRTC（WHIP）

OBS で WHIP を選び、サーバーに `https://HOST:8443/whip`、ベアラートークンに配信用シークレットを入力します。映像は H.264、音声は Opus です。

## ブラウザ配信

**配信する → ブラウザ配信** でカメラまたは共有画面とマイクを選び、ブラウザでアクセスを許可します。

Free のブラウザ配信は [ツール](https://nyst.live/tools/) で配信名を決め、`https://free.nyst.live:8443/?name=NAME` を開きます。

## RTSP（プッシュ）

監視カメラや一部の機材から、RTSP のプッシュ配信（ANNOUNCE → RECORD）で直接配信できます。

- `rtsp://HOST:554/SECRET`
- H.264 + AAC / `pcm_s16be` (L16)

## SRT (MPEG-TS)

SRT 対応ソフトで Caller を選び、配信 URL 全体をコピーします。既定は UDP 9000、映像は H.264、音声は AAC です。

`srt://HOST:9000?mode=caller&transtype=live&latency=120&streamid=%23%21%3A%3Ar%3DSECRET%2Cm%3Dpublish`

:::caution
`SECRET` は配信用の秘密キーです。RTSP・SRT の配信 URL はキーを含むため、視聴者には渡さないでください。
:::

## マルチトラック配信（Enhanced Broadcasting）

マルチトラック対応の配信では、OBS が複数画質の H.264 映像を作成して送信し、HLS で自動画質切り替え（ABR）ができます。

## よくある注意点

- **映像が映らない／音が出ない**: コーデックをご確認ください。映像は H.264、音声は AAC が基本です。詳細は [対応コーデック一覧](/services/streaming-service/nyan-streaming/codecs/)。
- **配信が突然切れる**: 連続配信時間やビットレートの上限に達していないかご確認ください。詳細は [プラン・制限・ポリシー](/services/streaming-service/nyan-streaming/plans-and-limits/)。
