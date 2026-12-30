---
title: "故障排除"
description: "推流與觀看問題，以及位元率、24 小時和違反條款所導致限制的處理方法"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 9
---

:::note
**Nyan Streaming Japan 不支援直播錄製和檔案上傳功能。** 本頁關於錄製和媒體的說明適用於支援這些功能的 Nyan Streaming 服務。
:::

# 故障排除

首先打開控制台的推流金鑰列表和金鑰詳情，檢查金鑰狀態、輸入位元率、當前選擇的節點／區域以及限制提示。

## 根據症狀檢查

| 症狀 | 首先檢查的內容 |
| --- | --- |
| 無法開始推流 | RTMP URL 和推流機密值、節點運行狀態、金鑰的限制提示 |
| 沒有影片 | 影片編解碼器是否為 H.264 (AVC) |
| 沒有聲音 | 檢查[音訊格式](/zh-hant/services/streaming-service/nyan-streaming/codecs/)。WebRTC 使用 Opus，RTMP 的 PCM 輸入使用 `pcm_s16le`，RTSP 使用 `pcm_s16be` |
| SRT 連線失敗 | 檢查 Caller、UDP 9000、MPEG-TS 及是否混用推流和觀看 URL |
| MoQ（測試版） 無法播放 | 切換至 WebRTC 或 HLS |
| 無法開始 RTSP 推流 | 服務提供商是否限制端口 554 或 RTSP 通信 |
| 無法在瀏覽器播放 HLS | URL 是否為 `.m3u8`，Safari 以外的瀏覽器是否使用支援 hls.js 的播放器 |
| 無法在 VRChat 播放 | 是否使用支援 AVPro 的播放器、RTSP / RTSPT URL，以及是否啟用 Stream Mode / Low Latency |
| 僅在 VRChat Public 中無法播放 | [世界允許的域名](/zh-hant/services/streaming-service/nyan-streaming/vrchat-world-domains/)和 `Allow Untrusted URLs` |
| 延遲較大 | 是否可以改用 RTSP 或 WebRTC (WHEP) 而不是 HLS |
| 直播中途斷開 | 位元率、連續直播 24 小時、違反條款的限制提示或通知 |

## 僅 RTSP 推流無法開始

檢查推流 URL 和連接埠 554 是否可用。無法使用 RTSP 時請嘗試 RTMP（AAC）或 WHIP（Opus）。

## 出現限制畫面

當直播因位元率、連續直播 24 小時或違反服務條款而停止時，會向觀眾顯示與限制原因對應的警告畫面，替代正常直播內容。控制台的金鑰列表會顯示原因；可自動解除的限制也會顯示預計解除時間。

:::note
免註冊的 `free.nyst.live` 依直播名稱限制。連續 10 分鐘超過 3,000 kbps 停用 1 小時，連續直播 24 小時停用 3 小時，均自動解除。下文適用於組織金鑰。
:::

### 連續直播超過 24 小時

在啟用限制的節點連續直播 24 小時後，組織全部金鑰停用 3 小時後自動恢復。

![連續直播超過 24 小時的限制畫面（日語）](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-en.png)

**處理方法**

1. 在控制台查看預計解除時間。
2. 解除前無法恢復推流。
3. 解除後，以新會話開始推流。
4. 長時間直播的條件請在服務控制台確認或[聯繫我們](https://krnk.org/contact/)。

### 超過輸入位元率上限

組織總位元率超限期間，連續推流滿 10 分鐘的金鑰從最晚開播的開始中斷，各停用 1 小時。最近 30 天累計 3 次，整個組織停用 24 小時。均自動解除。

![超過輸入位元率上限的限制畫面（日語）](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-en.png)

**處理方法**

1. 合計所有同時推流編碼器的影片與音訊位元率。
2. 降低每個直播的位元率，或結束不需要的同時直播，讓組織合計保持在上限以內。
3. 在控制台查看被停止金鑰的預計解除時間。
4. 解除後重新連線。必要時[加購位元率](/zh-hant/services/streaming-service/nyan-streaming/plans-and-limits/)。

### 其他違反服務條款的行為

違反條款可能停用指定金鑰、組織的全部金鑰，或相關使用者擁有之組織的全部金鑰。不會自動解除。請核對通知中的條款，改善違規情形後[聯絡我們](https://krnk.org/contact/)。

![違反服務條款的限制畫面（日語）](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-en.png)

[Nyan Streaming](https://nyst.live/terms/) / [Nyan Streaming Japan](https://jp.nyst.live/terms/)

## 其他上限

### 同時觀看人數

整個組織的同時觀看人數達到方案上限時，會拒絕新觀眾的連線。已在觀看的連線會繼續。請騰出名額，或更改方案／觀眾附加項。

### 儲存容量

組織達到儲存上限時，錄製會自動停止。直播本身會繼續，停止前的錄製內容會上傳。請刪除不需要的存檔或媒體，或者增加容量。

### 地區限制

請確認[支援的地區](/zh-hant/services/streaming-service/nyan-streaming/nodes/)和實際觀看 URL。日本據點也可能支援海外觀看。

## 聯繫時請提供的資訊

- 組織名稱和推流金鑰的**顯示名稱**（請勿發送推流機密值）
- 問題發生時間和時區
- 使用的節點／區域及協議（RTMP / RTSP / HLS / WebRTC）
- 控制台顯示的錯誤或限制原因
- 如附上 OBS 統計或日誌，請先移除推流機密值和個人資訊

## 相關頁面

- [如何選擇節點](/zh-hant/services/streaming-service/nyan-streaming/nodes/)
- [入門指南](/zh-hant/services/streaming-service/nyan-streaming/getting-started/)
- [支援的編解碼器](/zh-hant/services/streaming-service/nyan-streaming/codecs/)
- [方案、限制與政策](/zh-hant/services/streaming-service/nyan-streaming/plans-and-limits/)
- [控制台使用指南](/zh-hant/services/streaming-service/nyan-streaming/dashboard/)
