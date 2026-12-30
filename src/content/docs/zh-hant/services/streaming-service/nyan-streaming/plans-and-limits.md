---
title: "方案、限制與政策"
description: "方案的基本規則、推流與觀看限制以及使用政策概述"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 7
---

:::note
**Nyan Streaming Japan 不支援直播錄製和檔案上傳功能。** 本頁關於錄製和媒體的說明適用於支援這些功能的 Nyan Streaming 服務。
:::

# 方案、限制與政策

## 方案

費用、金鑰數、同時觀看人數和輸入位元率按組織計算。多路直播的觀看人數和位元率合併計算。轉推目標數按金鑰計算，保留期指分析資料。

| 方案 | 月費 JPY | 金鑰 | 同時觀看 | kbps | 儲存空間 GB | 轉推目標 | 分析 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Free | 0 | 1 | 20 | 2,000 | 0 | 0 | 6 h |
| Standard | 660 | 3 | 100 | 4,000 | 10 | 1 | 30 d |
| Pro | 1,320 | 6 | 200 | 8,000 | 20 | 3 | 180 d |
| Enterprise | ※ | ※ | ※ | ※ | ※ | ※ | 365 d |

※ Enterprise 價格和限額依合約而定。h 表示小時，d 表示天。

- [Nyan Streaming](https://nyst.live/pricing/) 支援 JPY、USD、EUR、KRW 和 TWD。組織的結算幣別確定後無法變更。錄影和上傳檔案共用儲存空間。
- [Nyan Streaming Japan](https://jp.nyst.live/pricing/) 列出 Standard、Pro 和 Enterprise，僅使用 JPY。儲存空間欄不適用。

### 方案與加購項目

1. 擁有者或副主持人開啟 **設定 → 帳單 → 方案與加購項目**。
2. Standard 和 Pro 可在 **加購位元率（Standard 以上）** 中選擇數量。每增加 **500 kbps 每月 550 JPY**，無須審核。
3. 按下 **套用變更**，核對金額並確認付款。尚未登記卡片時請選擇 **登記卡片並繼續**。沒有帳單頁面或使用 Enterprise 時請[聯絡我們](https://krnk.org/contact/)。

### Nyan Streaming 各幣別月費

| 月費 | JPY | USD | EUR | KRW | TWD |
| --- | ---: | ---: | ---: | ---: | ---: |
| Standard | 660 | 4.50 | 4.00 | 6,500 | 150 |
| Pro | 1,320 | 9.00 | 8.00 | 13,000 | 300 |
| +500 kbps | 550 | 3.75 | 3.30 | 5,400 | 125 |
| Pro · +1 個金鑰 | 330 | 2.25 | 2.00 | 3,250 | 75 |
| Standard / Pro · +5 GB | 330 | 2.25 | 2.00 | 3,250 | 75 |
| +50 觀眾 (Pro) | 550 | 3.75 | 3.30 | 5,400 | 125 |

## 推流與觀看的主要限制

### 連續直播 24 小時

在啟用時長限制的一般節點上，連續直播 24 小時後會中斷推流，**組織的所有金鑰**停用 3 小時後自動恢復。

連續直播 18 小時會觸發預警。收到通知後請確認結束時間，停止直播並至少休息 3 小時再開播。

### 輸入位元率超限

組織總位元率超限期間，連續推流滿 10 分鐘的金鑰會受限。系統從其中最晚開播的直播開始逐一中斷，直到總位元率回到上限以內。每個被停用的金鑰暫停 1 小時，計 1 次。最近 30 天內累計 3 次，整個組織暫停推流 24 小時。兩種限制均自動解除。

### free.nyst.live

免註冊免費伺服器也用於螢幕分享，輸入上限為 **3,000 kbps**。連續超限 10 分鐘會停用該直播名稱 1 小時，連續直播 24 小時則停用 3 小時。兩者均自動解除。控制面板中的 Free 方案上限為 **2,000 kbps**。

## 受限期間向觀眾顯示的畫面

一般節點可能顯示相應的限制警告。請在金鑰清單查看解除時間。

### 直播超過 24 小時

![連續直播超過 24 小時的限制畫面](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-en.png)

### 超過位元率上限

![超過輸入位元率上限的限制畫面](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-en.png)

### 其他違反服務條款的行為

![違反服務條款的限制畫面](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-en.png)

各類限制的解除步驟請參閱[故障排除](/zh-hant/services/streaming-service/nyan-streaming/troubleshooting/)。

## 使用政策

### 服務條款

違反條款可能停用指定金鑰、組織的全部金鑰，或相關使用者擁有之組織的全部金鑰。不會自動解除。請核對通知中的條款，改善違規情形後[聯絡我們](https://krnk.org/contact/)。

[Nyan Streaming](https://nyst.live/terms/) / [Nyan Streaming Japan](https://jp.nyst.live/terms/) · abuse@krnk.org

### 禁止直播的內容

- 您沒有必要直播權利的作品
- 違法內容
- 惡意內容

在 Nyan Streaming 上，僅當直播者本人擁有必要權利時，才能直播受版權保護的作品。詳情請參閱各服務的條款。

### 音樂使用報告

兩項服務的適用歌曲與回報方式不同。請參閱[音樂使用報告](/zh-hant/services/streaming-service/nyan-streaming/dashboard/music-reports/)。

## 相關頁面

- [如何選擇節點](/zh-hant/services/streaming-service/nyan-streaming/nodes/)
- [入門指南](/zh-hant/services/streaming-service/nyan-streaming/getting-started/)
- [功能概述與支援的協議](/zh-hant/services/streaming-service/nyan-streaming/overview/)
- [推流方式（接入）](/zh-hant/services/streaming-service/nyan-streaming/streaming-methods/)
- [觀看方式（播放）](/zh-hant/services/streaming-service/nyan-streaming/viewing-methods/)
- [控制台使用指南](/zh-hant/services/streaming-service/nyan-streaming/dashboard/)
- [故障排除](/zh-hant/services/streaming-service/nyan-streaming/troubleshooting/)
- [公開 API](/zh-hant/services/streaming-service/nyan-streaming/api/)
