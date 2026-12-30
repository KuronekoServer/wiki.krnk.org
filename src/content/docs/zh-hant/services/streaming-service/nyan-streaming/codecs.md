---
title: "支援的編解碼器"
description: "Nyan Streaming（現行伺服器）推流與觀看可用的編解碼器"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 6
---

# 支援的編解碼器

請推送 H.264（AVC）影片。伺服器不會重新編碼產生其他解析度。

## 各協定的音訊格式

| 協定 | 推流 | 播放 |
| --- | --- | --- |
| RTMP | AAC / PCM (`pcm_s16le`) | AAC |
| RTSP | AAC / L16 (`pcm_s16be`) | AAC / L16 |
| SRT (MPEG-TS) | AAC | AAC |
| WebRTC | WHIP · Opus | WHEP · Opus |
| HLS | — | AAC |
| MoQ（測試版） | — | AAC / Opus |

RTSP 輸入使用 `pcm_s16be`（L16），RTMP 輸入使用 `pcm_s16le`。要收聽 PCM，請用 RTSP。HLS、RTMP、SRT 播放使用 AAC，WebRTC（WHEP）使用 Opus。

未啟用音效時，WHEP 可直接播放 WHIP 的原始 Opus，同時伺服器也會產生 AAC。AAC 輸入會轉為 Opus 供 WHEP 使用。

## 上混

對立體聲輸入啟用上混後，AAC 輸出為 5.1（6 聲道），PCM 為 8 聲道。WebRTC 播放為立體聲。請使用支援多聲道的播放器測試。

## 在 VRChat 中觀看

RTSP / RTSPT · H.264 + AAC / L16
PC 建議使用 RTSPT，Quest 建議使用 RTSP。請參閱[影片播放器設定與檢查](/zh-hant/services/streaming-service/nyan-streaming/video-player-settings/)。
