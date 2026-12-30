---
title: "录像"
description: "搜索、播放、分享、下载、重命名和删除云端录制"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 2
---

:::note
**Nyan Streaming Japan 不支持直播录制和文件上传功能。** 本页面关于录制和媒体的说明适用于支持这些功能的 Nyan Streaming 服务。
:::

在 **录像** 中搜索和播放组织的录像。

![录制总数、总时长、平均时长和录制搜索框](/images/nyan-streaming/dashboard/archives.png)

:::note
本页截图中的界面语言为日语。
:::

## 支持录制的节点

:::note
需使用 Nyan Streaming Standard、Pro 或包含录像的 Enterprise 合同，并选择支持录像的节点，留出可用空间。
:::

## 创建录制

1. 从**推流密钥**打开目标密钥。
2. **录制内容 → 录制内容启用**
3. 开始推流。
4. 直播结束并处理完成后，在 **录像** 中查看。

录像与[媒体](/zh-hans/services/streaming-service/nyan-streaming/dashboard/media/)共用组织的[存储配额](/zh-hans/services/streaming-service/nyan-streaming/plans-and-limits/)。

## 页面顶部统计

| 项目 | 含义 |
| --- | --- |
| **录像总数** | 录制的会话数 |
| **总持续时间** | 所有录制时长的合计 |
| **平均时间** | 每个会话的平均录制时长 |

期间可选择**全部／过去 7 天／过去 30 天／过去 90 天**。搜索栏可按录制名称或推流密钥名称筛选。

## 录制操作

每行的操作菜单可用于在新选项卡观看、下载、复制直链、重命名和删除。选择多行后可批量下载或批量删除，使用 **出口全部** 可将所选时段的录制列表导出为 JSON。

重命名会更改列表和观看页面的显示名称，以及下载时的文件名，但不会改变直链 URL。

:::caution
删除的录制无法恢复。请先下载需要的录制，并确认目标标题和开始时间后再删除。
:::

## 未显示录制时

- 确认是否使用启用了录制的推流密钥进行直播。
- 确认节点支持录像并等待处理完成。若显示 **中途停止的录制**，请查看停止原因和可播放的部分。
- 在[媒体](/zh-hans/services/streaming-service/nyan-streaming/dashboard/media/)中检查组织存储是否已达上限。
- 确认左上角选择了正确的团队。

## 相关页面

- [推流密钥](/zh-hans/services/streaming-service/nyan-streaming/dashboard/stream-keys/)
- [媒体](/zh-hans/services/streaming-service/nyan-streaming/dashboard/media/)
- [套餐与限制](/zh-hans/services/streaming-service/nyan-streaming/plans-and-limits/)
