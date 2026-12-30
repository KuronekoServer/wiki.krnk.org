---
title: "伺服器狀態"
description: "各區域與直播節點的在線狀態和檢查方法"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 6
---

在 **伺服器狀態** 可查看各節點的 **維護中** 標記。區域內只要有上線節點，區域就顯示上線。沒有上線節點且有節點正在維護時，區域也顯示 **維護中**。

![各區域的伺服器狀態卡片和重新整理按鈕](/images/nyan-streaming/dashboard/servers.png)

:::note
本頁截圖使用日文介面。
:::

## 如何查看

頂端顯示上線數、節點總數、區域數和最後更新時間。未公開的節點計入總數，但不單獨列出。

點擊**重新整理**可重新獲取最新狀態。無法連線 API 或沒有已登記伺服器時，頁面會顯示相應狀態。

## 如何選擇節點

在金鑰詳細資料的 **直播準備** 查看伺服器 URL 和推流金鑰。要更換連線位址，請開啟 **其他地區和協定**。 [選擇服務與節點](/zh-hant/services/streaming-service/nyan-streaming/nodes/)。

## 推流前或故障時的檢查

1. 確認要用於推流的區域是否在線。
2. 如離線，請重新加載，並查看 [KuronekoServer Status](https://status.krnk.org/)。
3. 如有其他可用區域，將該區域的推流 URL 設定到 OBS 等軟體。
4. 開始推流後，在[分析](/zh-hant/services/streaming-service/nyan-streaming/dashboard/analytics/)中確認是否收到輸入。

:::note
僅在控制台中顯示或選擇節點，並不會固定連線目標。實際連線目標由輸入直播軟體的 URL 決定。
:::

## 相關頁面

- [如何選擇節點](/zh-hant/services/streaming-service/nyan-streaming/nodes/)
- [推流方式](/zh-hant/services/streaming-service/nyan-streaming/streaming-methods/)
- [分析](/zh-hant/services/streaming-service/nyan-streaming/dashboard/analytics/)
- [故障排除](/zh-hant/services/streaming-service/nyan-streaming/troubleshooting/)
