---
title: "分析"
description: "查看實時觀眾人數、位元率、直播質量和身份驗證日誌"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 4
---

**分析**可透過實時數值和時間序列資料查看組織內正在直播的流。

![分析頁面觀眾分頁中的同時觀看人數與輸入位元率趨勢](/images/nyan-streaming/dashboard/analytics.png)

:::note
本頁截圖使用日文介面。
:::

## 4 個分頁

| 分頁 | 可查看的內容 |
| --- | --- |
| **觀眾** | 活躍直播數、同時觀看人數、總輸入位元率和即時圖表 |
| **時間趨勢** | 指定期間內觀眾人數和直播量的時間序列統計 |
| **效能** | 平均輸入／輸出、按金鑰排名及觀看協議構成 |
| **驗證記錄** | 最近推流身份驗證的成功／失敗、使用者、IP 地址和日期時間 |

## 觀眾與流健康狀態

可比較組織即時總量與各金鑰的觀看人數、輸入輸出位元率及觀看協定。

### Free · 6 h / Standard · 30 d / Pro · 180 d / Enterprise · 365 d

在方案的分析資料保留期內選擇查看範圍。該期限不適用於錄影檔案。

輸入指主播到伺服器的通信，輸出指伺服器到觀眾的通信。只有輸入為 0 時，請檢查推流來源；只有輸出不增長時，請檢查觀看 URL 或身份驗證設定。

## 效能

可查看各金鑰的輸入位元率排名、HLS / WHEP / RTSP 等連線構成、每個流的平均值和最後更新時間。可用於比較更改推流設定或切換觀看方式前後的情況。

## 驗證記錄

用於監控寫入（推流）身份驗證結果。如持續失敗，請檢查推流金鑰、接入機密值、推流 URL 和來源 IP 限制。日誌不會顯示機密值本身。

:::note
沒有直播時，實時數值和排名會為空。如顯示無法連線 API 的錯誤，請先檢查重新加載後問題是否仍然存在，再參閱[故障排除](/zh-hant/services/streaming-service/nyan-streaming/troubleshooting/)。
:::

## 相關頁面

- [推流金鑰](/zh-hant/services/streaming-service/nyan-streaming/dashboard/stream-keys/)
- [活動](/zh-hant/services/streaming-service/nyan-streaming/dashboard/activity/)
- [故障排除](/zh-hant/services/streaming-service/nyan-streaming/troubleshooting/)
