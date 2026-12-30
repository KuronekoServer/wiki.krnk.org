---
title: "使用者"
description: "邀請和搜尋團隊成員、更改角色和移除成員"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 8
---

**使用者**用於管理組織成員、權限、邀請狀態和最後活躍時間。

## 如何查看頁面

**組織成員** 頂端會顯示成員總數、含擁有者在內的管理員人數和待處理邀請數。在 **所有成員** 中依姓名搜尋，可查看電子郵件地址、角色、狀態和最後活動時間。

![組織成員清單、角色選單和邀請按鈕](/images/nyan-streaming/dashboard/users.png)

:::note
本頁截圖使用日文介面。
:::

## 角色

| 角色 | 權限範圍參考 |
| --- | --- |
| **擁有者** | 管理帳單、組織與金鑰，移轉擁有權及刪除組織 |
| **副主持人** | 管理帳單、組織設定與金鑰。無法移轉擁有權或刪除組織 |
| **成員** | 查看金鑰和分析。無法建立、刪除金鑰或變更帳單 |

:::note
**成員**也能使用 **多畫面** 和 [直播調音台](/zh-hant/services/streaming-service/nyan-streaming/live-mixer/) 並儲存音訊設定。
:::

## 邀請成員

1. 點擊**邀請成員**。
2. 輸入受邀者的電子郵件地址，選擇副主持人或成員。
3. 發送後，確認狀態變為**已邀請**。
4. 對方加入後，狀態變為**活躍**。

待處理邀請可從操作選單重新發送或取消。

## 更改角色和移除成員

在 **所有成員** 的 **角色** 欄中切換 **副主持人** 和 **成員**。此處無法變更 **擁有者** 角色。移除成員後，該成員便無法存取組織資料。

:::caution
人員交接或離職時，除移除成員外，還應考慮重新生成或撤銷曾分享的推流金鑰和 API 金鑰。請勿移除最後一名所有者。
:::

## 相關頁面

- [設定](/zh-hant/services/streaming-service/nyan-streaming/dashboard/settings/)
- [活動](/zh-hant/services/streaming-service/nyan-streaming/dashboard/activity/)
- [推流金鑰](/zh-hant/services/streaming-service/nyan-streaming/dashboard/stream-keys/)
