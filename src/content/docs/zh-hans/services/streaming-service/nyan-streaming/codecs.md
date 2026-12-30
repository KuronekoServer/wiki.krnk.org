---
title: "支持的编解码器"
description: "Nyan Streaming（现行服务器）推流与观看可用的编解码器"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 6
---

# 支持的编解码器

请推送 H.264（AVC）视频。服务器不会重新编码生成其他分辨率。

## 各协议的音频格式

| 协议 | 推流 | 播放 |
| --- | --- | --- |
| RTMP | AAC / PCM (`pcm_s16le`) | AAC |
| RTSP | AAC / L16 (`pcm_s16be`) | AAC / L16 |
| SRT (MPEG-TS) | AAC | AAC |
| WebRTC | WHIP · Opus | WHEP · Opus |
| HLS | — | AAC |
| MoQ（测试版） | — | AAC / Opus |

RTSP 输入使用 `pcm_s16be`（L16），RTMP 输入使用 `pcm_s16le`。要收听 PCM，请用 RTSP。HLS、RTMP、SRT 播放使用 AAC，WebRTC（WHEP）使用 Opus。

未启用音效时，WHEP 可直接播放 WHIP 的原始 Opus，同时服务器也会生成 AAC。AAC 输入会转为 Opus 供 WHEP 使用。

## 上混

对立体声输入启用上混后，AAC 输出为 5.1（6 声道），PCM 为 8 声道。WebRTC 播放为立体声。请使用支持多声道的播放器测试。

## 在 VRChat 中观看

RTSP / RTSPT · H.264 + AAC / L16
PC 推荐使用 RTSPT，Quest 推荐使用 RTSP。请参阅[视频播放器设置与检查](/zh-hans/services/streaming-service/nyan-streaming/video-player-settings/)。
