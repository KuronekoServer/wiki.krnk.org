---
title: "媒體"
description: "上傳、播放、重新命名和刪除 CDN 媒體，以及查看組織儲存"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 3
---

:::note
**Nyan Streaming Japan 不支援直播錄製和檔案上傳功能。** 本頁關於錄製和媒體的說明適用於支援這些功能的 Nyan Streaming 服務。
:::

**媒體**可用於上傳影片、圖片及其他檔案，並透過 CDN 分發。錄製和手動上傳使用同一份組織儲存。

![組織儲存空間用量與明細、上傳區域和已上傳的媒體](/images/nyan-streaming/dashboard/media.png)

:::note
本頁截圖使用日文介面。
:::

## 組織儲存

在 **組織儲存空間** 查看已用和剩餘容量，以及錄影和媒體的用量明細。截圖為 Enterprise 組織的範例，實際配額依合約而定。

即使檔案不超過 10 GB，若計入錄影後總量超限，也無法開始上傳。請清理檔案或[增加容量](/zh-hant/services/streaming-service/nyan-streaming/plans-and-limits/)。

## 上傳檔案

1. 點擊上傳區域，或拖放檔案。
2. 傳輸達到 100% 後，請保持頁面開啟直到儲存完成。
3. 在列表中確認名稱、類型、大小和狀態。

單個檔案上限為 **10 GB**。影片處理期間可能無法立即播放。如顯示**失敗**，請檢查容量和網路狀態後重新上傳。

## 上傳後的操作

- 影片可透過播放按鈕檢查內容。
- 重新命名時保留擴展名，僅更改基本檔案名。
- 允許使用英文字母、數字、連字號（`-`）和底線（`_`）。不允許使用空格、日文或其他符號。
- 可刪除不需要的檔案。

:::caution
重新命名媒體後，檔案 URL 也會變化，舊 URL 將失效。請同時更新網站、公告和播放器等處已分享的連結。
:::

:::caution
刪除無法撤銷。請確認沒有正在使用的 URL 後再刪除。
:::

## 相關頁面

- [錄影](/zh-hant/services/streaming-service/nyan-streaming/dashboard/archives/)
- [方案與限制](/zh-hant/services/streaming-service/nyan-streaming/plans-and-limits/)
- [影片播放器設定](/zh-hant/services/streaming-service/nyan-streaming/video-player-settings/)
