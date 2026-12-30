---
title: KuronekoServer Uptime
description: 监控网站与服务器，并接收故障通知。
---

KuronekoServer Uptime 监控网站和服务器的运行状态，并在发生故障或恢复时发送通知。

[官方网站](https://uptime.krnk.org/) · [控制台](https://dash.uptime.krnk.org/) · [API 参考](/zh-hans/services/uptime/api/)

- **监控** — 通过 HTTP、TCP、DNS 和 Ping 检查可用性，也可使用心跳监控定时任务，或通过代理监控服务器。
- **通知** — 通过电子邮件、Discord、Slack 或 Webhook 等渠道接收故障和恢复通知。
- **状态页面** — 向用户公布服务运行状况、故障和维护计划。

## 创建 API 密钥 <span id="api-key"></span>

1. 在控制台打开对应的组织，进入 <strong lang="en">Organization → Developers → API keys</strong>。
2. 选择 <strong lang="en">Create API key</strong>，输入名称，在 <strong lang="en">Scopes</strong> 中选择所需权限，然后选择 <strong lang="en">Create</strong>。
3. 选择 <strong lang="en">Copy API key</strong> 保存密钥。控制台只会显示密钥一次。
