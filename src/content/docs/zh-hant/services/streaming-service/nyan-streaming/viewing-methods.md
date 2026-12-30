---
title: "觀看方式（播放）"
description: "HLS / RTSP / RTSPT / RTMP / WebRTC (WHEP) / SRT / MoQ（測試版）"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 5
---

:::note
Nyan Streaming 免費伺服器 `free.nyst.live` 無須註冊控制台即可使用。Nyan Streaming 使用 [dash.nyst.live](https://dash.nyst.live/)，Nyan Streaming Japan 使用 [dash.jp.nyst.live](https://dash.jp.nyst.live/)。請確認適用於所用服務和合約的串流與觀看 URL。
:::

# 觀看方式（播放）

在 **推流金鑰** 開啟金鑰，選取 **直播準備 → 其他地區和協定**，前往 **串流伺服器**。以下為預設連接埠範例。請將 `HOST` 換成對應協定的位址，以畫面顯示的 URL 為準。

## 查看觀看 URL

`ORG` 是組織短名稱，`VIEW` 是觀看金鑰。免註冊的 Free 伺服器只使用直播名稱。

:::note
只分享觀看 URL。重新產生推流金鑰不會變更觀看金鑰。
:::

## HLS

- HTTPS (443) · TS: `https://HOST/ORG/VIEW/index.m3u8`
- fMP4: `https://HOST/ORG/VIEW/index.fmp4.m3u8`
- Free: `https://free.nyst.live/NAME/index.m3u8`

使用 Safari、VLC 或支援 hls.js 的播放器開啟。多畫質自動切換使用 `master.m3u8` 或 `master.fmp4.m3u8`。

### 固定畫質

控制面板不顯示固定畫質 URL。以 720p 為例，替換末尾檔名即可。

- `https://HOST/ORG/VIEW/720p.m3u8`
- `https://HOST/ORG/VIEW/720p.fmp4.m3u8`

直播必須提供指定高度的影片。單一畫質僅支援原始高度。缺少該畫質或中繼節點回傳 404 時，請改用一般 URL。

## RTSP / RTSPT (554)

- `rtsp://HOST/ORG/VIEW`
- TCP: `rtspt://HOST/ORG/VIEW`
- Free · PC: `rtspt://free.nyst.live/NAME`
- Free · Quest: `rtsp://free.nyst.live/NAME`

[VRChat · AVPro](/zh-hant/services/streaming-service/nyan-streaming/video-player-settings/) · [Video Player Allowed Domains](/zh-hant/services/streaming-service/nyan-streaming/vrchat-world-domains/)

## RTMP (1935/TCP)

`rtmp://HOST/ORG/VIEW`

## SRT (9000/UDP)

`srt://HOST:9000?mode=caller&transtype=live&streamid=read:ORG/VIEW`

將觀看 URL 貼到 SRT 播放器。`read:` 後是組織短名稱和觀看金鑰。

## WebRTC (WHEP) / MoQ（測試版）

- WHEP: `https://HOST:8443/whep/ORG/VIEW`
- Free: `https://free.nyst.live:8443/?name=NAME`

在金鑰詳細資料的 **觀看** 中選擇 WebRTC、HLS 或 **MoQ（測試版）**。MoQ 需要瀏覽器和節點支援。無法播放時請切換到 WebRTC 或 HLS。

## 直播觀看

- Nyan Streaming: `https://dash.nyst.live/watch/ORG/VIEW`
- Nyan Streaming Japan: `https://dash.jp.nyst.live/watch/ORG/VIEW`

觀眾可在瀏覽器開啟這些頁面。頻道請省略 `/VIEW`。可用 `?protocol=auto`、`?protocol=webrtc`、`?protocol=moq` 或 `?protocol=hls` 選擇播放方式。

MoQ 使用 WebTransport（預設 UDP 443）或 WebSocket（HTTPS 443）。

## 頻道

頻道播放省略觀看金鑰。切換直播來源時 URL 不變。

`https://HOST/ORG/index.m3u8`

## 相關頁面

- [如何選擇節點](/zh-hant/services/streaming-service/nyan-streaming/nodes/)
- [支援的編解碼器](/zh-hant/services/streaming-service/nyan-streaming/codecs/)
- [影片播放器設定與檢查](/zh-hant/services/streaming-service/nyan-streaming/video-player-settings/)
