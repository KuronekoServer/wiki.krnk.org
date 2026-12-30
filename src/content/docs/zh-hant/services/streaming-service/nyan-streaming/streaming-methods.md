---
title: "推流方式（接入）"
description: "RTMP / RTSP / WHIP / SRT (MPEG-TS) · OBS · 瀏覽器推流"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 4
---

:::note
Nyan Streaming 免費伺服器 `free.nyst.live` 無須註冊控制台即可使用。Nyan Streaming 使用 [dash.nyst.live](https://dash.nyst.live/)，Nyan Streaming Japan 使用 [dash.jp.nyst.live](https://dash.jp.nyst.live/)。請確認適用於所用服務和合約的串流與觀看 URL。
:::

# 推流方式（接入）

使用 WebRTC 觀看時，在 OBS 中選擇 H.264，設定 **B 影格為 0、關鍵影格間隔為 1 秒**。影片可先用 1,000–1,500 kbps，包含音訊的總輸入位元率須在上限以內。

## 查看推流地址和推流金鑰

在 **推流金鑰** 開啟金鑰，選取 **直播準備 → 其他地區和協定**，前往 **串流伺服器**。以下為預設連接埠範例。請將 `HOST` 換成對應協定的位址，以畫面顯示的 URL 為準。

服務和連線位址請參閱[選擇服務與節點](/zh-hant/services/streaming-service/nyan-streaming/nodes/)。

:::caution
請勿分享推流金鑰。如有外洩，請重新產生並更新推流軟體設定。
:::

## RTMP（OBS 等）

支援從 OBS Studio 等常見直播軟體推流。

- OBS → RTMP (`1935/TCP`) → `rtmp://HOST/live`
- H.264 + AAC / `pcm_s16le`

`live` 是應用程式名稱範例。在 OBS 的推流金鑰欄另貼推流金鑰。免註冊的 [Free 工具](https://nyst.live/tools/) 使用 `rtmp://free.nyst.live/live` 和直播名稱。

我們提供可簡便地為 OBS 設定低延遲的設定檔。請使用[低延遲 OBS 設定檔](/zh-hant/services/streaming-service/nyan-streaming/obs-profile/)。

## WebRTC（WHIP）

在 OBS 中選擇 WHIP，伺服器填 `https://HOST:8443/whip`，Bearer 權杖填推流金鑰。使用 H.264 影片和 Opus 音訊。

## 瀏覽器推流

在 **開始直播 → 瀏覽器推流** 選擇攝影機或分享畫面及麥克風，並在瀏覽器中授權。

使用 Free 瀏覽器推流時，請在[工具](https://nyst.live/tools/)設定直播名稱並開啟 `https://free.nyst.live:8443/?name=NAME`。

## RTSP（推送）

可從監控攝影機或部分設備透過 RTSP 推送（ANNOUNCE → RECORD）直接推流。

- `rtsp://HOST:554/SECRET`
- H.264 + AAC / `pcm_s16be` (L16)

## SRT (MPEG-TS)

在 SRT 推流軟體中選擇 Caller，複製完整推流 URL。預設使用 UDP 9000、H.264 影片和 AAC 音訊。

`srt://HOST:9000?mode=caller&transtype=live&latency=120&streamid=%23%21%3A%3Ar%3DSECRET%2Cm%3Dpublish`

:::caution
`SECRET` 代表推流金鑰。RTSP 和 SRT 推流 URL 包含金鑰，請勿分享給觀眾。
:::

## 多軌推流（Enhanced Broadcasting）

多軌直播由 OBS 編碼並傳送多種畫質的 H.264 影片，供 HLS 自動切換畫質（ABR）。

## 常見注意事項

- **沒有影片／沒有聲音**：請檢查編解碼器。影片通常使用 H.264，音訊通常使用 AAC。詳情請參閱[支援的編解碼器](/zh-hant/services/streaming-service/nyan-streaming/codecs/)。
- **直播突然斷開**：請確認是否達到連續直播時長或位元率上限。詳情請參閱[方案、限制與政策](/zh-hant/services/streaming-service/nyan-streaming/plans-and-limits/)。
