---
title: "対応コーデック一覧"
description: "Nyan Streaming（現行サーバー）の配信・視聴で利用できるコーデック"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 6
---

# 対応コーデック一覧

映像は H.264（AVC）で送ります。サーバーは画質別に映像を再エンコードしません。

## 音声の対応表

| 方式 | 配信 | 視聴 |
| --- | --- | --- |
| RTMP | AAC / PCM (`pcm_s16le`) | AAC |
| RTSP | AAC / L16 (`pcm_s16be`) | AAC / L16 |
| SRT (MPEG-TS) | AAC | AAC |
| WebRTC | WHIP · Opus | WHEP · Opus |
| HLS | — | AAC |
| MoQ（ベータ） | — | AAC / Opus |

PCM 入力は RTSP では `pcm_s16be`（L16）、RTMP では `pcm_s16le` を使います。PCM をそのまま聴くには RTSP を使います。HLS・RTMP・SRT の視聴は AAC、WebRTC（WHEP）は Opus です。

WHIP の Opus は音声処理がなければ WHEP でそのまま再生し、AAC 用にも変換します。AAC 入力は WHEP 向けに Opus に変換します。

## アップミックス

ステレオ入力でアップミックスを選ぶと、AAC は 5.1（6ch）、PCM は 8ch になります。WebRTC の視聴音声はステレオです。多チャンネルに対応したプレイヤーで確認してください。

## VRChat での視聴について

RTSP / RTSPT · H.264 + AAC / L16
PC は RTSPT、Quest は RTSP を推奨します。[ビデオプレイヤーの設定/確認](/services/streaming-service/nyan-streaming/video-player-settings/) をご覧ください。
