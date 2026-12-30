---
title: "視聴方法（再生）"
description: "HLS / RTSP / RTSPT / RTMP / WebRTC (WHEP) / SRT / MoQ（ベータ）"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 5
---

:::note
Nyan Streaming の無料サーバー `free.nyst.live` はダッシュボードへの登録なしで利用できます。Nyan Streaming の管理画面は [dash.nyst.live](https://dash.nyst.live/)、Nyan Streaming Japan の管理画面は [dash.jp.nyst.live](https://dash.jp.nyst.live/) です。サービスと契約に合う配信・視聴 URL を確認してください。
:::

# 視聴方法（再生）

**ストリームキー** でキーを開き、**配信の準備 → ほかの地域・プロトコル** から **配信サーバー** に移動します。以下は既定ポートの例です。`HOST` は方式ごとの接続先に置き換え、画面の URL を優先してください。

## 視聴 URL の確認

`ORG` は組織スラッグ、`VIEW` は視聴キーです。登録不要の Free では、代わりに配信名だけを使います。

:::note
視聴者には視聴 URL だけを渡します。配信用のシークレットを再生成しても視聴キーは変わりません。
:::

## HLS

- HTTPS (443) · TS: `https://HOST/ORG/VIEW/index.m3u8`
- fMP4: `https://HOST/ORG/VIEW/index.fmp4.m3u8`
- Free: `https://free.nyst.live/NAME/index.m3u8`

Safari や VLC で開くか、hls.js 対応プレイヤーを使います。複数画質の自動切替には `master.m3u8` または `master.fmp4.m3u8` を使います。

### 画質を固定する

固定 URL はダッシュボードに表示されません。720p の例では、末尾のファイル名を次のように置き換えます。

- `https://HOST/ORG/VIEW/720p.m3u8`
- `https://HOST/ORG/VIEW/720p.fmp4.m3u8`

指定した高さの映像が必要です。単一画質なら元の高さだけが使えます。画質がない場合や中継先で 404 が返った場合は通常の URL に戻します。

## RTSP / RTSPT (554)

- `rtsp://HOST/ORG/VIEW`
- TCP: `rtspt://HOST/ORG/VIEW`
- Free · PC: `rtspt://free.nyst.live/NAME`
- Free · Quest: `rtsp://free.nyst.live/NAME`

[VRChat · AVPro](/services/streaming-service/nyan-streaming/video-player-settings/) · [Video Player Allowed Domains](/services/streaming-service/nyan-streaming/vrchat-world-domains/)

## RTMP (1935/TCP)

`rtmp://HOST/ORG/VIEW`

## SRT (9000/UDP)

`srt://HOST:9000?mode=caller&transtype=live&streamid=read:ORG/VIEW`

SRT 対応プレイヤーに視聴用の URL を貼り付けます。`read:` の後は組織スラッグと視聴キーです。

## WebRTC (WHEP) / MoQ（ベータ）

- WHEP: `https://HOST:8443/whep/ORG/VIEW`
- Free: `https://free.nyst.live:8443/?name=NAME`

キー詳細の **視聴** から WebRTC、HLS、**MoQ（ベータ）** を選べます。MoQ は対応ブラウザとノードで利用できます。再生できないときは WebRTC または HLS に切り替えます。

## ライブ視聴

- Nyan Streaming: `https://dash.nyst.live/watch/ORG/VIEW`
- Nyan Streaming Japan: `https://dash.jp.nyst.live/watch/ORG/VIEW`

視聴者がブラウザで開けるページです。チャンネルの場合は `/VIEW` を省きます。再生方式は `?protocol=auto`、`?protocol=webrtc`、`?protocol=moq`、`?protocol=hls` で選べます。

MoQ は WebTransport（既定 UDP 443）または WebSocket（HTTPS 443）を使います。

## チャンネル

番組送出を使う場合は視聴キーを省きます。送出元が変わっても URL は同じです。

`https://HOST/ORG/index.m3u8`

## 関連ページ

- [ノードの選び方](/services/streaming-service/nyan-streaming/nodes/)
- [対応コーデック一覧](/services/streaming-service/nyan-streaming/codecs/)
- [ビデオプレイヤーの設定/確認](/services/streaming-service/nyan-streaming/video-player-settings/)
