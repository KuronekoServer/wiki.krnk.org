---
title: "套餐、限制与政策"
description: "套餐的基本规则、推流与观看限制以及使用政策概述"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 7
---

:::note
**Nyan Streaming Japan 不支持直播录制和文件上传功能。** 本页面关于录制和媒体的说明适用于支持这些功能的 Nyan Streaming 服务。
:::

# 套餐、限制与政策

## 套餐

费用、密钥数、同时观看人数和输入码率按组织计算。多路直播的观看人数和码率合并计算。转推目标数按密钥计算，保留期指分析数据。

| 方案 | 月费 JPY | 密钥 | 同时观看 | kbps | 存储 GB | 转推目标 | 分析 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Free | 0 | 1 | 20 | 2,000 | 0 | 0 | 6 h |
| Standard | 660 | 3 | 100 | 4,000 | 10 | 1 | 30 d |
| Pro | 1,320 | 6 | 200 | 8,000 | 20 | 3 | 180 d |
| Enterprise | ※ | ※ | ※ | ※ | ※ | ※ | 365 d |

※ Enterprise 价格和限额按合同约定。h 表示小时，d 表示天。

- [Nyan Streaming](https://nyst.live/pricing/) 支持 JPY、USD、EUR、KRW 和 TWD。组织的结算币种确定后不能更改。录像和上传文件共用存储空间。
- [Nyan Streaming Japan](https://jp.nyst.live/pricing/) 列出 Standard、Pro 和 Enterprise，仅使用 JPY。存储一栏不适用。

### 计划和补充

1. 拥有者或副主持人打开 **设置 → 账单 → 计划和补充**。
2. Standard 和 Pro 可在 **额外的比特率 (标准+)** 中选择数量。每增加 **500 kbps 每月 550 JPY**，无需审核。
3. 点击 **应用变化**，核对金额并确认付款。尚未登记卡片时请选择 **添加银行卡并继续**。没有账单页面或使用 Enterprise 时请[联系我们](https://krnk.org/contact/)。

### Nyan Streaming 各币种月费

| 月费 | JPY | USD | EUR | KRW | TWD |
| --- | ---: | ---: | ---: | ---: | ---: |
| Standard | 660 | 4.50 | 4.00 | 6,500 | 150 |
| Pro | 1,320 | 9.00 | 8.00 | 13,000 | 300 |
| +500 kbps | 550 | 3.75 | 3.30 | 5,400 | 125 |
| Pro · +1 个密钥 | 330 | 2.25 | 2.00 | 3,250 | 75 |
| Standard / Pro · +5 GB | 330 | 2.25 | 2.00 | 3,250 | 75 |
| +50 观众 (Pro) | 550 | 3.75 | 3.30 | 5,400 | 125 |

## 推流与观看的主要限制

### 连续直播 24 小时

在启用时长限制的普通节点上，连续直播 24 小时后会断开推流，**组织的所有密钥**停用 3 小时后自动恢复。

连续直播 18 小时会触发预警。收到通知后请检查结束时间，停止直播并至少休息 3 小时再开播。

### 输入码率超限

组织总码率超限期间，连续推流满 10 分钟的密钥会受限。系统从其中最晚开播的直播开始逐一断开，直到总码率回到上限以内。每个被停用的密钥暂停 1 小时，计 1 次。最近 30 天内累计 3 次，整个组织暂停推流 24 小时。两种限制均自动解除。

### free.nyst.live

免注册免费服务器也用于屏幕共享，输入上限为 **3,000 kbps**。连续超限 10 分钟会停用该直播名称 1 小时，连续直播 24 小时则停用 3 小时。两者均自动解除。控制面板中的 Free 方案上限为 **2,000 kbps**。

## 受限期间向观众显示的画面

普通节点可能显示相应的限制警告。请在密钥列表查看解除时间。

### 直播超过 24 小时

![连续直播超过 24 小时的限制画面](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-en.png)

### 超过码率上限

![超过输入码率上限的限制画面](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-en.png)

### 其他违反服务条款的行为

![违反服务条款的限制画面](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-en.png)

各类限制的解除步骤请参阅[故障排除](/zh-hans/services/streaming-service/nyan-streaming/troubleshooting/)。

## 使用政策

### 服务条款

违反条款可能停用指定密钥、组织的全部密钥，或相关用户所拥有组织的全部密钥。不会自动解除。请核对通知中的条款，纠正违规行为后[联系我们](https://krnk.org/contact/)。

[Nyan Streaming](https://nyst.live/terms/) / [Nyan Streaming Japan](https://jp.nyst.live/terms/) · abuse@krnk.org

### 禁止直播的内容

- 您没有必要直播权利的作品
- 违法内容
- 恶意内容

在 Nyan Streaming 上，仅当直播者本人拥有必要权利时，才能直播受版权保护的作品。详情请参阅各服务的条款。

### 音乐使用报告

两项服务的适用歌曲和报告方式不同。请参阅[音乐使用报告](/zh-hans/services/streaming-service/nyan-streaming/dashboard/music-reports/)。

## 相关页面

- [如何选择节点](/zh-hans/services/streaming-service/nyan-streaming/nodes/)
- [入门指南](/zh-hans/services/streaming-service/nyan-streaming/getting-started/)
- [功能概述与支持的协议](/zh-hans/services/streaming-service/nyan-streaming/overview/)
- [推流方式（接入）](/zh-hans/services/streaming-service/nyan-streaming/streaming-methods/)
- [观看方式（播放）](/zh-hans/services/streaming-service/nyan-streaming/viewing-methods/)
- [控制台使用指南](/zh-hans/services/streaming-service/nyan-streaming/dashboard/)
- [故障排除](/zh-hans/services/streaming-service/nyan-streaming/troubleshooting/)
- [公开 API](/zh-hans/services/streaming-service/nyan-streaming/api/)
