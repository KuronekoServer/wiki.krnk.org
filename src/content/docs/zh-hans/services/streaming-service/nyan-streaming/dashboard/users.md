---
title: "用户"
description: "邀请和搜索团队成员、更改角色和移除成员"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 8
---

**用户**用于管理组织成员、权限、邀请状态和最后活跃时间。

## 如何查看页面

**组织成员** 顶部显示成员总数、包含拥有者在内的管理员人数和待处理邀请数。在 **所有成员** 中按姓名搜索，查看邮箱地址、角色、状态和最后活跃时间。

![组织成员列表、角色选择器和邀请按钮](/images/nyan-streaming/dashboard/users.png)

:::note
本页截图中的界面语言为日语。
:::

## 角色

| 角色 | 权限范围参考 |
| --- | --- |
| **拥有者** | 管理账单、组织和密钥，转移所有权及删除组织 |
| **副主持人** | 管理账单、组织设置和密钥。不能转移所有权或删除组织 |
| **成员** | 查看密钥和分析。不能创建、删除密钥或更改账单 |

:::note
**成员**也能使用 **多画面** 和 [直播调音台](/zh-hans/services/streaming-service/nyan-streaming/live-mixer/) 并保存音频设置。
:::

## 邀请成员

1. 点击**邀请成员**。
2. 输入受邀人的邮箱，选择副主持人或成员。
3. 发送后，确认状态变为**已邀请**。
4. 对方加入后，状态变为**活跃**。

待处理邀请可从操作菜单重新发送或取消。

## 更改角色和移除成员

在 **所有成员** 的 **角色** 列中切换 **副主持人** 和 **成员**。此处不能更改 **拥有者** 角色。被移除的成员将无法访问组织数据。

:::caution
人员交接或离职时，除移除成员外，还应考虑重新生成或撤销曾分享的推流密钥和 API 密钥。请勿移除最后一名所有者。
:::

## 相关页面

- [设置](/zh-hans/services/streaming-service/nyan-streaming/dashboard/settings/)
- [活动](/zh-hans/services/streaming-service/nyan-streaming/dashboard/activity/)
- [推流密钥](/zh-hans/services/streaming-service/nyan-streaming/dashboard/stream-keys/)
