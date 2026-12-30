---
title: "錄影"
description: "搜尋、播放、分享、下載、重新命名和刪除雲端錄製"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 2
---

:::note
**Nyan Streaming Japan 不支援直播錄製和檔案上傳功能。** 本頁關於錄製和媒體的說明適用於支援這些功能的 Nyan Streaming 服務。
:::

在 **錄影** 中搜尋及播放組織的錄影。

![錄影總數、總時長、平均時長和錄影搜尋欄](/images/nyan-streaming/dashboard/archives.png)

:::note
本頁截圖使用日文介面。
:::

## 支援錄製的節點

:::note
需使用 Nyan Streaming Standard、Pro 或包含錄影的 Enterprise 合約，並選擇支援錄影的節點，預留可用空間。
:::

## 建立錄製

1. 從**推流金鑰**打開目標金鑰。
2. **錄製內容 → 錄影已啟用**
3. 開始推流。
4. 直播結束並處理完成後，在 **錄影** 中查看。

錄影與[媒體](/zh-hant/services/streaming-service/nyan-streaming/dashboard/media/)共用組織的[儲存空間](/zh-hant/services/streaming-service/nyan-streaming/plans-and-limits/)。

## 頁面頂部統計

| 項目 | 含義 |
| --- | --- |
| **錄影總數** | 錄製的工作階段數 |
| **總時間** | 所有錄製時長的合計 |
| **平均時間** | 每個會話的平均錄製時長 |

期間可選擇**全部／過去 7 天／過去 30 天／過去 90 天**。搜尋欄可依錄影名稱或推流金鑰名稱篩選。

## 錄製操作

每行的操作選單可用於在新分頁觀看、下載、複製直接連結、重新命名和刪除。選擇多行後可批量下載或批量刪除，使用 **全部匯出** 可將所選期間的錄影清單匯出為 JSON。

重新命名會更改列表和觀看頁面的顯示名稱，以及下載時的檔案名，但不會改變直接連結 URL。

:::caution
刪除的錄製無法恢復。請先下載需要的錄製，並確認目標標題和開始時間後再刪除。
:::

## 未顯示錄製時

- 確認是否使用啟用了錄製的推流金鑰進行直播。
- 確認節點支援錄影並等待處理完成。若顯示 **中途停止的錄影**，請查看停止原因和可播放的部分。
- 在[媒體](/zh-hant/services/streaming-service/nyan-streaming/dashboard/media/)中檢查組織儲存是否已達上限。
- 確認左上角選擇了正確的團隊。

## 相關頁面

- [推流金鑰](/zh-hant/services/streaming-service/nyan-streaming/dashboard/stream-keys/)
- [媒體](/zh-hant/services/streaming-service/nyan-streaming/dashboard/media/)
- [方案與限制](/zh-hant/services/streaming-service/nyan-streaming/plans-and-limits/)
