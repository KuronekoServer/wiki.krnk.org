---
title: "功能概述与支持的协议"
description: "Nyan Streaming 支持的协议、编解码器、延迟与主要功能概览"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 3
---

:::note
**Nyan Streaming Japan 不支持直播录制和文件上传功能。** 本页面关于录制和媒体的说明适用于支持这些功能的 Nyan Streaming 服务。
:::

# 功能概述与支持的协议

[Nyan Streaming](https://nyst.live/) 支持海外直播、录制和上传。[Nyan Streaming Japan](https://jp.nyst.live/) 面向日本境内的直播。普通版通过邮件申报适用曲目，Japan 通过控制台申报。详见 [音乐使用报告](/zh-hans/services/streaming-service/nyan-streaming/dashboard/music-reports/)。

## 支持的协议

### 推流（接入）

| [开始直播](/zh-hans/services/streaming-service/nyan-streaming/streaming-methods/) | H.264 |
| --- | --- |
| RTMP | OBS · AAC / PCM (`pcm_s16le`) |
| WebRTC (WHIP) | 浏览器推流 / OBS · Opus |
| RTSP | ANNOUNCE / RECORD · AAC / L16 (`pcm_s16be`) |
| SRT | Caller · MPEG-TS · AAC |

### 观看（播放）

| [观看](/zh-hans/services/streaming-service/nyan-streaming/viewing-methods/) | H.264 |
| --- | --- |
| RTSP / RTSPT | VRChat · AVPro |
| WebRTC (WHEP) | Opus |
| MoQ（测试版） | WebTransport / WebSocket · AAC / Opus |
| RTMP | AAC |
| HLS | TS / fMP4 · AAC |
| SRT | Caller · MPEG-TS · AAC |

:::note
如需最低延迟，请使用 **RTSP** 或 **WebRTC (WHEP)**；如优先考虑兼容性，请使用 **HLS**。由于其工作机制，HLS 的延迟比其他方式更大。
:::

## 支持的编解码器

视频保持 H.264，音频按观看协议转换。[支持的编解码器](/zh-hans/services/streaming-service/nyan-streaming/codecs/)

## 主要功能

- [多画面](/zh-hans/services/streaming-service/nyan-streaming/dashboard/) — 同时监看多路直播。
- **录制（存档）** — 可录制直播，稍后观看或下载（是否可用取决于套餐和设置）。
- **转推（中继）** — 可将收到的直播同时转发至 YouTube、Twitch 等外部 RTMP 目标。
- **节目播出（频道／直播切换器）** — 可在保持观众连接的情况下，切换通过组织 URL 播出的直播。
- **多个节点／区域** — 可从多个服务器（节点）推流和观看，支持按地区分发。
- [直播调音台](/zh-hans/services/streaming-service/nyan-streaming/live-mixer/) — 查看并实时调整每路直播的音频电平。
- **Enhanced Broadcasting** — 使用 OBS 发送的多种 H.264 画质进行 HLS 切换。
- **控制台管理** — 可通过网页管理推流密钥、观看 URL、录制、API 密钥、IP 规则、通知和团队（组织）等。
- **公开 API** — 提供可获取服务器状态、直播状态和观众人数的 API。

## 相关页面

- [如何选择节点](/zh-hans/services/streaming-service/nyan-streaming/nodes/)
- [推流方式（接入）](/zh-hans/services/streaming-service/nyan-streaming/streaming-methods/)
- [观看方式（播放）](/zh-hans/services/streaming-service/nyan-streaming/viewing-methods/)
- [支持的编解码器](/zh-hans/services/streaming-service/nyan-streaming/codecs/)
- [套餐、限制与政策](/zh-hans/services/streaming-service/nyan-streaming/plans-and-limits/)
- [控制台使用指南](/zh-hans/services/streaming-service/nyan-streaming/dashboard/)
- [公开 API](/zh-hans/services/streaming-service/nyan-streaming/api/)
- [低延迟 OBS 配置文件](/zh-hans/services/streaming-service/nyan-streaming/obs-profile/)
- [视频播放器设置与检查](/zh-hans/services/streaming-service/nyan-streaming/video-player-settings/)
