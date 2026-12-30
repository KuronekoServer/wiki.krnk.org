---
title: "機能概要・対応プロトコル"
description: "Nyan Streaming の対応プロトコル・コーデック・遅延・主な機能の総覧"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 3
---

:::note
**Nyan Streaming Japan では、配信の録画とファイルのアップロード機能を利用できません。** このページの録画・メディア関連の説明は、対応する Nyan Streaming の機能についてのものです。
:::

# 機能概要・対応プロトコル

[Nyan Streaming](https://nyst.live/) は海外向け配信や録画・アップロードに、[Nyan Streaming Japan](https://jp.nyst.live/) は日本国内向け配信に対応します。対象楽曲の申告は通常版ではメール、Japan ではダッシュボードから行います。詳しくは [楽曲利用申請](/services/streaming-service/nyan-streaming/dashboard/music-reports/) をご覧ください。

## 対応プロトコル

### 配信（取り込み）

| [配信する](/services/streaming-service/nyan-streaming/streaming-methods/) | H.264 |
| --- | --- |
| RTMP | OBS · AAC / PCM (`pcm_s16le`) |
| WebRTC (WHIP) | ブラウザ配信 / OBS · Opus |
| RTSP | ANNOUNCE / RECORD · AAC / L16 (`pcm_s16be`) |
| SRT | Caller · MPEG-TS · AAC |

### 視聴（再生）

| [視聴](/services/streaming-service/nyan-streaming/viewing-methods/) | H.264 |
| --- | --- |
| RTSP / RTSPT | VRChat · AVPro |
| WebRTC (WHEP) | Opus |
| MoQ（ベータ） | WebTransport / WebSocket · AAC / Opus |
| RTMP | AAC |
| HLS | TS / fMP4 · AAC |
| SRT | Caller · MPEG-TS · AAC |

:::note
最低遅延を狙う場合は **RTSP** または **WebRTC (WHEP)** を、互換性を優先する場合は **HLS** をご利用ください。HLS はその仕組み上、他方式より遅延が大きくなります。
:::

## 対応コーデック

映像は H.264 のまま配信し、音声は視聴方式に合わせて変換します。[対応コーデック](/services/streaming-service/nyan-streaming/codecs/)

## 主な機能

- [マルチビュー](/services/streaming-service/nyan-streaming/dashboard/) — 複数の配信を同時に確認できます。
- **録画（アーカイブ）** — 配信を録画して後から視聴・ダウンロードできます（プラン・設定により利用可）。
- **再配信（リレー）** — 受け取った配信を YouTube・Twitch など外部の RTMP 送信先へ同時転送できます。
- **番組送出（チャンネル / ライブスイッチャー）** — 組織の URL で「今どの配信を流すか」を、視聴者の接続を維持したまま切り替えられます。
- **複数ノード／リージョン** — 複数のサーバー（ノード）から配信・視聴でき、地域に応じた配信に対応します。
- [ライブミキサー](/services/streaming-service/nyan-streaming/live-mixer/) — 配信ごとの音声レベルの確認とライブ調整ができます。
- **Enhanced Broadcasting** — OBS で送った H.264 の複数画質を HLS で切り替えます。
- **ダッシュボード管理** — ストリームキー・視聴 URL・録画・API キー・IP ルール・通知・チーム（組織）などを Web から管理できます。
- **公開 API** — サーバー稼働状況・配信状況・視聴者数を取得できる API を提供します。

## 関連ページ

- [ノードの選び方](/services/streaming-service/nyan-streaming/nodes/)
- [配信方法（取り込み）](/services/streaming-service/nyan-streaming/streaming-methods/)
- [視聴方法（再生）](/services/streaming-service/nyan-streaming/viewing-methods/)
- [対応コーデック一覧](/services/streaming-service/nyan-streaming/codecs/)
- [プラン・制限・ポリシー](/services/streaming-service/nyan-streaming/plans-and-limits/)
- [ダッシュボードの使い方](/services/streaming-service/nyan-streaming/dashboard/)
- [公開 API](/services/streaming-service/nyan-streaming/api/)
- [低遅延 OBS プロファイル](/services/streaming-service/nyan-streaming/obs-profile/)
- [ビデオプレイヤーの設定/確認](/services/streaming-service/nyan-streaming/video-player-settings/)
