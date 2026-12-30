---
title: "控制台使用指南"
description: "Nyan Streaming 控制台的页面结构与按目的分类的操作指南"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 8
---

:::note
**Nyan Streaming Japan 不支持直播录制和文件上传功能。** 本页面关于录制和媒体的说明适用于支持这些功能的 Nyan Streaming 服务。
:::

:::note
Nyan Streaming 免费服务器 `free.nyst.live` 无需注册控制台即可使用。Nyan Streaming 使用 [dash.nyst.live](https://dash.nyst.live/)，Nyan Streaming Japan 使用 [dash.jp.nyst.live](https://dash.jp.nyst.live/)。请确认适用于所用服务和合同的推流与观看 URL。
:::

首次使用请按[入门指南](/zh-hans/services/streaming-service/nyan-streaming/getting-started/)同意条款并设置推流。

:::note
设置和使用情况按**组织（团队）**管理。登录后，请在左上角选择要操作的团队。
:::

首页显示直播数、同时观看人数、密钥数、服务器状态和最近操作。支持存储时还会显示用量。

:::note
截图展示的是 Enterprise 组织的日语界面。配额和存储容量取决于合同，服务器和区域数量可能变化。
:::

**Nyan Streaming**

![显示直播数量、存储用量、服务器状态和最近活动的控制台](/images/nyan-streaming/dashboard/overview.png)

**Nyan Streaming Japan**

![组织菜单中包含音乐使用报告的 Japan 控制台](/images/nyan-streaming/dashboard/overview-japan.png)

## 按目的查找指南

| 要进行的操作 | 页面 |
| --- | --- |
| 管理推流密钥及推流／观看 URL | [推流密钥](/zh-hans/services/streaming-service/nyan-streaming/dashboard/stream-keys/) |
| 监听和调整直播音频 | [直播调音台](/zh-hans/services/streaming-service/nyan-streaming/live-mixer/) |
| 查找和保存云端录制 | [录像](/zh-hans/services/streaming-service/nyan-streaming/dashboard/archives/) |
| 管理通过 CDN 分发的文件 | [媒体](/zh-hans/services/streaming-service/nyan-streaming/dashboard/media/) |
| 查看观众人数和直播质量 | [分析](/zh-hans/services/streaming-service/nyan-streaming/dashboard/analytics/) |
| 查询身份验证、设置变更等操作历史 | [活动记录](/zh-hans/services/streaming-service/nyan-streaming/dashboard/activity/) |
| 查看直播节点的在线状态 | [服务器状态](/zh-hans/services/streaming-service/nyan-streaming/dashboard/servers/) |
| Nyan Streaming Japan · 报告 JASRAC / NexTone 管理音乐作品的使用 | [音乐使用报告](/zh-hans/services/streaming-service/nyan-streaming/dashboard/music-reports/) |
| 管理成员邀请和权限 | [用户](/zh-hans/services/streaming-service/nyan-streaming/dashboard/users/) |
| 更改组织、账单、通知和安全设置 | [设置](/zh-hans/services/streaming-service/nyan-streaming/dashboard/settings/) |

## 多画面

![多画面中的全局播放协议、各画面的播放协议和固定按钮](/images/nyan-streaming/dashboard/multiview.png)

1. 选择组织并打开 **多画面**，同时查看多个密钥的画面和直播状态。
2. **全局播放协议** 可选 **自动**、WebRTC、MoQ（测试版） 或 HLS。自动模式按 WebRTC → MoQ → HLS 的顺序尝试可用方式，存在 B 帧时跳过 WebRTC。
3. 可单独修改每个画面的 **播放协议**，选择 **跟随全局设置** 恢复。音量和静音可单独控制。播放名额或带宽不足时，优先播放已开启声音或**固定**的画面。

## 通知

点击铃铛可查看全部通知、筛选未读通知或全部标为已读。在 **设置 → 通知** 选择接收渠道。

## 相关页面

- [入门指南](/zh-hans/services/streaming-service/nyan-streaming/getting-started/)
- [推流方式](/zh-hans/services/streaming-service/nyan-streaming/streaming-methods/)
- [套餐、限制与政策](/zh-hans/services/streaming-service/nyan-streaming/plans-and-limits/)
- [故障排除](/zh-hans/services/streaming-service/nyan-streaming/troubleshooting/)
