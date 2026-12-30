---
title: "功能概述與支援的協議"
description: "Nyan Streaming 支援的協議、編解碼器、延遲與主要功能概覽"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 3
---

:::note
**Nyan Streaming Japan 不支援直播錄製和檔案上傳功能。** 本頁關於錄製和媒體的說明適用於支援這些功能的 Nyan Streaming 服務。
:::

# 功能概述與支援的協議

[Nyan Streaming](https://nyst.live/) 支援海外直播、錄製和上傳。[Nyan Streaming Japan](https://jp.nyst.live/) 適用於日本境內的直播。一般版透過電子郵件申報適用曲目，Japan 透過控制面板申報。詳見 [音樂使用報告](/zh-hant/services/streaming-service/nyan-streaming/dashboard/music-reports/)。

## 支援的協議

### 推流（接入）

| [開始直播](/zh-hant/services/streaming-service/nyan-streaming/streaming-methods/) | H.264 |
| --- | --- |
| RTMP | OBS · AAC / PCM (`pcm_s16le`) |
| WebRTC (WHIP) | 瀏覽器推流 / OBS · Opus |
| RTSP | ANNOUNCE / RECORD · AAC / L16 (`pcm_s16be`) |
| SRT | Caller · MPEG-TS · AAC |

### 觀看（播放）

| [觀看](/zh-hant/services/streaming-service/nyan-streaming/viewing-methods/) | H.264 |
| --- | --- |
| RTSP / RTSPT | VRChat · AVPro |
| WebRTC (WHEP) | Opus |
| MoQ（測試版） | WebTransport / WebSocket · AAC / Opus |
| RTMP | AAC |
| HLS | TS / fMP4 · AAC |
| SRT | Caller · MPEG-TS · AAC |

:::note
如需最低延遲，請使用 **RTSP** 或 **WebRTC (WHEP)**；如優先考慮兼容性，請使用 **HLS**。由於其工作機制，HLS 的延遲比其他方式更大。
:::

## 支援的編解碼器

影片維持 H.264，音訊依觀看協定轉換。[支援的編解碼器](/zh-hant/services/streaming-service/nyan-streaming/codecs/)

## 主要功能

- [多畫面](/zh-hant/services/streaming-service/nyan-streaming/dashboard/) — 同時監看多路直播。
- **錄製（存檔）** — 可錄製直播，稍後觀看或下載（是否可用取決於方案和設定）。
- **轉推（中繼）** — 可將收到的直播同時轉發至 YouTube、Twitch 等外部 RTMP 目標。
- **節目播出（頻道／直播切換器）** — 可在保持觀眾連線的情況下，切換透過組織 URL 播出的直播。
- **多個節點／區域** — 可從多個伺服器（節點）推流和觀看，支援按地區分發。
- [直播調音台](/zh-hant/services/streaming-service/nyan-streaming/live-mixer/) — 查看並即時調整每路直播的音訊電平。
- **Enhanced Broadcasting** — 使用 OBS 傳送的多種 H.264 畫質進行 HLS 切換。
- **控制台管理** — 可透過網頁管理推流金鑰、觀看 URL、錄製、API 金鑰、IP 規則、通知和團隊（組織）等。
- **公開 API** — 提供可獲取伺服器狀態、直播狀態和觀眾人數的 API。

## 相關頁面

- [如何選擇節點](/zh-hant/services/streaming-service/nyan-streaming/nodes/)
- [推流方式（接入）](/zh-hant/services/streaming-service/nyan-streaming/streaming-methods/)
- [觀看方式（播放）](/zh-hant/services/streaming-service/nyan-streaming/viewing-methods/)
- [支援的編解碼器](/zh-hant/services/streaming-service/nyan-streaming/codecs/)
- [方案、限制與政策](/zh-hant/services/streaming-service/nyan-streaming/plans-and-limits/)
- [控制台使用指南](/zh-hant/services/streaming-service/nyan-streaming/dashboard/)
- [公開 API](/zh-hant/services/streaming-service/nyan-streaming/api/)
- [低延遲 OBS 設定檔](/zh-hant/services/streaming-service/nyan-streaming/obs-profile/)
- [影片播放器設定與檢查](/zh-hant/services/streaming-service/nyan-streaming/video-player-settings/)
