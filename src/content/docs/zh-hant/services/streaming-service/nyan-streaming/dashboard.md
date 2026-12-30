---
title: "控制台使用指南"
description: "Nyan Streaming 控制台的頁面結構與按目的分類的操作指南"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 8
---

:::note
**Nyan Streaming Japan 不支援直播錄製和檔案上傳功能。** 本頁關於錄製和媒體的說明適用於支援這些功能的 Nyan Streaming 服務。
:::

:::note
Nyan Streaming 免費伺服器 `free.nyst.live` 無須註冊控制台即可使用。Nyan Streaming 使用 [dash.nyst.live](https://dash.nyst.live/)，Nyan Streaming Japan 使用 [dash.jp.nyst.live](https://dash.jp.nyst.live/)。請確認適用於所用服務和合約的串流與觀看 URL。
:::

首次使用請依[入門指南](/zh-hant/services/streaming-service/nyan-streaming/getting-started/)同意條款並設定推流。

:::note
設定和使用情況按**組織（團隊）**管理。登入後，請在左上角選擇要操作的團隊。
:::

首頁顯示直播數、同時觀看人數、金鑰數、伺服器狀態與最近操作。支援儲存空間時也會顯示用量。

:::note
截圖為 Enterprise 組織的日文介面。配額和儲存容量依合約而定，伺服器和區域數量可能變動。
:::

**Nyan Streaming**

![顯示直播數量、儲存空間用量、伺服器狀態和近期活動的控制面板](/images/nyan-streaming/dashboard/overview.png)

**Nyan Streaming Japan**

![組織選單中有音樂使用報告的 Japan 控制面板](/images/nyan-streaming/dashboard/overview-japan.png)

## 按目的查找指南

| 要進行的操作 | 頁面 |
| --- | --- |
| 管理推流金鑰及推流／觀看 URL | [推流金鑰](/zh-hant/services/streaming-service/nyan-streaming/dashboard/stream-keys/) |
| 監聽和調整直播音訊 | [直播調音台](/zh-hant/services/streaming-service/nyan-streaming/live-mixer/) |
| 查找和保存雲端錄製 | [錄影](/zh-hant/services/streaming-service/nyan-streaming/dashboard/archives/) |
| 管理透過 CDN 分發的檔案 | [媒體](/zh-hant/services/streaming-service/nyan-streaming/dashboard/media/) |
| 查看觀眾人數和直播質量 | [分析](/zh-hant/services/streaming-service/nyan-streaming/dashboard/analytics/) |
| 查詢身份驗證、設定變更等操作歷史 | [活動記錄](/zh-hant/services/streaming-service/nyan-streaming/dashboard/activity/) |
| 查看直播節點的在線狀態 | [伺服器狀態](/zh-hant/services/streaming-service/nyan-streaming/dashboard/servers/) |
| Nyan Streaming Japan · 報告 JASRAC / NexTone 管理音樂作品的使用 | [音樂使用報告](/zh-hant/services/streaming-service/nyan-streaming/dashboard/music-reports/) |
| 管理成員邀請和權限 | [使用者](/zh-hant/services/streaming-service/nyan-streaming/dashboard/users/) |
| 更改組織、帳單、通知和安全設定 | [設定](/zh-hant/services/streaming-service/nyan-streaming/dashboard/settings/) |

## 多畫面

![多畫面的全域播放協定、各畫面的播放協定和固定按鈕](/images/nyan-streaming/dashboard/multiview.png)

1. 選擇組織並開啟 **多畫面**，同時查看多個金鑰的畫面和直播狀態。
2. **全域播放協定** 可選 **自動**、WebRTC、MoQ（測試版） 或 HLS。自動模式依 WebRTC → MoQ → HLS 的順序嘗試可用方式，有 B 影格時略過 WebRTC。
3. 可單獨修改每個畫面的 **播放協定**，選擇 **跟隨全域設定** 還原。音量和靜音可個別控制。播放名額或頻寬不足時，優先播放已開啟聲音或**固定**的畫面。

## 通知

按一下鈴鐺可查看全部通知、篩選未讀通知或全部標為已讀。在 **設定 → 通知** 選擇接收管道。

## 相關頁面

- [入門指南](/zh-hant/services/streaming-service/nyan-streaming/getting-started/)
- [推流方式](/zh-hant/services/streaming-service/nyan-streaming/streaming-methods/)
- [方案、限制與政策](/zh-hant/services/streaming-service/nyan-streaming/plans-and-limits/)
- [故障排除](/zh-hant/services/streaming-service/nyan-streaming/troubleshooting/)
