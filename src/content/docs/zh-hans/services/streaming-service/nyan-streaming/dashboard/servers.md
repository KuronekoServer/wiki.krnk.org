---
title: "服务器状态"
description: "各区域与直播节点的在线状态和检查方法"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 6
---

在 **服务器状态** 可查看各节点的 **维护中** 标记。区域内只要有在线节点，区域就显示在线。没有在线节点且有节点正在维护时，区域也显示 **维护中**。

![各区域的服务器状态卡片和刷新按钮](/images/nyan-streaming/dashboard/servers.png)

:::note
本页截图中的界面语言为日语。
:::

## 如何查看

顶部显示在线数、节点总数、区域数和最后更新时间。未公开的节点计入总数，但不单独列出。

点击**刷新**可重新获取最新状态。无法连接 API 或没有已登记服务器时，页面会显示相应状态。

## 如何选择节点

在密钥详情的 **直播准备** 中查看服务器 URL 和推流密钥。要更换连接地址，请打开 **其他地区和协议**。 [选择服务和节点](/zh-hans/services/streaming-service/nyan-streaming/nodes/)。

## 推流前或故障时的检查

1. 确认要用于推流的区域是否在线。
2. 如离线，请重新加载，并查看 [KuronekoServer Status](https://status.krnk.org/)。
3. 如有其他可用区域，将该区域的推流 URL 设置到 OBS 等软件。
4. 开始推流后，在[分析](/zh-hans/services/streaming-service/nyan-streaming/dashboard/analytics/)中确认是否收到输入。

:::note
仅在控制台中显示或选择节点，并不会固定连接目标。实际连接目标由输入直播软件的 URL 决定。
:::

## 相关页面

- [如何选择节点](/zh-hans/services/streaming-service/nyan-streaming/nodes/)
- [推流方式](/zh-hans/services/streaming-service/nyan-streaming/streaming-methods/)
- [分析](/zh-hans/services/streaming-service/nyan-streaming/dashboard/analytics/)
- [故障排除](/zh-hans/services/streaming-service/nyan-streaming/troubleshooting/)
