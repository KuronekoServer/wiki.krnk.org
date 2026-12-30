---
title: "媒体"
description: "上传、播放、重命名和删除 CDN 媒体，以及查看组织存储"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 3
---

:::note
**Nyan Streaming Japan 不支持直播录制和文件上传功能。** 本页面关于录制和媒体的说明适用于支持这些功能的 Nyan Streaming 服务。
:::

**媒体**可用于上传视频、图片及其他文件，并通过 CDN 分发。录制和手动上传使用同一份组织存储。

![组织存储用量及明细、上传区域和已上传的媒体](/images/nyan-streaming/dashboard/media.png)

:::note
本页截图中的界面语言为日语。
:::

## 组织存储

在 **组织存储** 中查看已用和剩余容量以及录制和媒体的用量明细。截图展示的是 Enterprise 组织，实际配额取决于合同。

即使文件不超过 10 GB，若计入录像后总量超限，也无法开始上传。请清理文件或[增加容量](/zh-hans/services/streaming-service/nyan-streaming/plans-and-limits/)。

## 上传文件

1. 点击上传区域，或拖放文件。
2. 传输达到 100% 后，保持页面打开直至保存完成。
3. 在列表中确认名称、类型、大小和状态。

单个文件上限为 **10 GB**。视频处理期间可能无法立即播放。如显示**失败**，请检查容量和网络状态后重新上传。

## 上传后的操作

- 视频可通过播放按钮检查内容。
- 重命名时保留扩展名，仅更改基本文件名。
- 允许使用英文字母、数字、连字符（`-`）和下划线（`_`）。不允许使用空格、日文或其他符号。
- 可删除不需要的文件。

:::caution
重命名媒体后，文件 URL 也会变化，旧 URL 将失效。请同时更新网站、公告和播放器等处已分享的链接。
:::

:::caution
删除无法撤销。请确认没有正在使用的 URL 后再删除。
:::

## 相关页面

- [录像](/zh-hans/services/streaming-service/nyan-streaming/dashboard/archives/)
- [套餐与限制](/zh-hans/services/streaming-service/nyan-streaming/plans-and-limits/)
- [视频播放器设置](/zh-hans/services/streaming-service/nyan-streaming/video-player-settings/)
