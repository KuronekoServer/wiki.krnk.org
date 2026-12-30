---
title: "活动记录"
description: "身份验证、推流密钥、账单、团队变更等的审计日志"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 5
---

**活动记录**是用于追踪组织内用户操作和系统事件的审计页面。

![活动摘要、日志搜索和导出按钮](/images/nyan-streaming/dashboard/activity.png)

:::note
本页截图中的界面语言为日语。
:::

## 统计卡片

**过去 24 小时** 显示近期活动总数。其他卡片分别统计已加载日志中的认证失败、密钥创建与删除、成员邀请与移除次数。

## 主要记录事件

- 登录成功或失败、退出、注册、使用 KRNK ID 登录或关联、完成初始设置
- 创建、更新、删除和重新生成推流密钥
- 频道切换、增删转推目标，以及支持录像时的重命名、下载和删除
- 创建／撤销 API 密钥、通知测试
- 套餐升级／降级
- 成员邀请／删除／角色变更、设置变更

## 查询日志

通过搜索栏筛选事件描述。每行显示事件、执行者、日期时间以及能够获取时的 IP 地址，可通过操作菜单打开详情或标记为已审核。

点击 **出口全部** 可将已加载的日志导出为 CSV，也可以只导出选中的行。有删除权限时可删除选中的日志。

:::caution
删除审计日志后，将无法再用于调查。通常应先导出保存后再删除。
:::

## 发现可疑操作时

1. 记录事件执行者、日期时间、IP 地址和目标。
2. 与[分析](/zh-hans/services/streaming-service/nyan-streaming/dashboard/analytics/)中的身份验证日志核对时间。
3. 如怀疑密钥泄露，请重新生成[推流密钥](/zh-hans/services/streaming-service/nyan-streaming/dashboard/stream-keys/)。
4. 在[设置](/zh-hans/services/streaming-service/nyan-streaming/dashboard/settings/)和[用户](/zh-hans/services/streaming-service/nyan-streaming/dashboard/users/)中检查不需要的会话或成员。

## 相关页面

- [分析](/zh-hans/services/streaming-service/nyan-streaming/dashboard/analytics/)
- [用户](/zh-hans/services/streaming-service/nyan-streaming/dashboard/users/)
- [设置](/zh-hans/services/streaming-service/nyan-streaming/dashboard/settings/)
