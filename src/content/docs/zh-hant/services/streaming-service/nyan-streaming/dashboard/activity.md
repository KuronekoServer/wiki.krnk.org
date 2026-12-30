---
title: "活動記錄"
description: "身份驗證、推流金鑰、帳單、團隊變更等的審計日誌"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 5
---

**活動記錄**是用於追蹤組織內使用者操作和系統事件的審計頁面。

![活動摘要、記錄搜尋和匯出按鈕](/images/nyan-streaming/dashboard/activity.png)

:::note
本頁截圖使用日文介面。
:::

## 統計卡片

**過去 24 小時** 顯示近期活動總數。其他卡片分別統計已載入記錄中的驗證失敗、金鑰建立與刪除、成員邀請與移除次數。

## 主要記錄事件

- 登入成功或失敗、登出、註冊、使用 KRNK ID 登入或連結、完成初始設定
- 建立、更新、刪除和重新生成推流金鑰
- 頻道切換、新增及刪除轉推目標，以及支援錄影時的重新命名、下載和刪除
- 建立／撤銷 API 金鑰、通知測試
- 方案升級／降級
- 成員邀請／刪除／角色變更、設定變更

## 查詢日誌

透過搜尋欄篩選事件說明。每行顯示事件、執行者、日期時間以及能夠獲取時的 IP 地址，可透過操作選單打開詳情或標記為已審覈。

按 **全部匯出** 可將已載入的記錄匯出為 CSV，也可以只匯出選取的列。有刪除權限時可刪除選取的記錄。

:::caution
刪除審計日誌後，將無法再用於調查。通常應先匯出保存後再刪除。
:::

## 發現可疑操作時

1. 記錄事件執行者、日期時間、IP 地址和目標。
2. 與[分析](/zh-hant/services/streaming-service/nyan-streaming/dashboard/analytics/)中的身份驗證日誌覈對時間。
3. 如懷疑金鑰洩漏，請重新生成[推流金鑰](/zh-hant/services/streaming-service/nyan-streaming/dashboard/stream-keys/)。
4. 在[設定](/zh-hant/services/streaming-service/nyan-streaming/dashboard/settings/)和[使用者](/zh-hant/services/streaming-service/nyan-streaming/dashboard/users/)中檢查不需要的會話或成員。

## 相關頁面

- [分析](/zh-hant/services/streaming-service/nyan-streaming/dashboard/analytics/)
- [使用者](/zh-hant/services/streaming-service/nyan-streaming/dashboard/users/)
- [設定](/zh-hant/services/streaming-service/nyan-streaming/dashboard/settings/)
