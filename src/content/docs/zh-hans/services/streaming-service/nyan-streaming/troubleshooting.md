---
title: "故障排除"
description: "推流与观看问题，以及码率、24 小时和违反条款所导致限制的处理方法"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 9
---

:::note
**Nyan Streaming Japan 不支持直播录制和文件上传功能。** 本页面关于录制和媒体的说明适用于支持这些功能的 Nyan Streaming 服务。
:::

# 故障排除

首先打开控制台的推流密钥列表和密钥详情，检查密钥状态、输入码率、当前选择的节点／区域以及限制提示。

## 根据症状检查

| 症状 | 首先检查的内容 |
| --- | --- |
| 无法开始推流 | RTMP URL 和推流机密值、节点运行状态、密钥的限制提示 |
| 没有视频 | 视频编解码器是否为 H.264 (AVC) |
| 没有声音 | 检查[音频格式](/zh-hans/services/streaming-service/nyan-streaming/codecs/)。WebRTC 使用 Opus，RTMP 的 PCM 输入使用 `pcm_s16le`，RTSP 使用 `pcm_s16be` |
| SRT 连接失败 | 检查 Caller、UDP 9000、MPEG-TS 以及是否混用推流和观看 URL |
| MoQ（测试版） 无法播放 | 切换到 WebRTC 或 HLS |
| 无法开始 RTSP 推流 | 服务提供商是否限制端口 554 或 RTSP 通信 |
| 无法在浏览器播放 HLS | URL 是否为 `.m3u8`，Safari 以外的浏览器是否使用支持 hls.js 的播放器 |
| 无法在 VRChat 播放 | 是否使用支持 AVPro 的播放器、RTSP / RTSPT URL，以及是否启用 Stream Mode / Low Latency |
| 仅在 VRChat Public 中无法播放 | [世界允许的域名](/zh-hans/services/streaming-service/nyan-streaming/vrchat-world-domains/)和 `Allow Untrusted URLs` |
| 延迟较大 | 是否可以改用 RTSP 或 WebRTC (WHEP) 而不是 HLS |
| 直播中途断开 | 码率、连续直播 24 小时、违反条款的限制提示或通知 |

## 仅 RTSP 推流无法开始

检查推流 URL 和端口 554 是否可用。无法使用 RTSP 时请尝试 RTMP（AAC）或 WHIP（Opus）。

## 出现限制画面

当直播因码率、连续直播 24 小时或违反服务条款而停止时，会向观众显示与限制原因对应的警告画面，替代正常直播内容。控制台的密钥列表会显示原因；可自动解除的限制也会显示预计解除时间。

:::note
免注册的 `free.nyst.live` 按直播名称限制。连续 10 分钟超过 3,000 kbps 停用 1 小时，连续直播 24 小时停用 3 小时，均自动解除。下文适用于组织密钥。
:::

### 连续直播超过 24 小时

在启用限制的节点连续直播 24 小时后，组织全部密钥停用 3 小时后自动恢复。

![连续直播超过 24 小时的限制画面（日语）](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-en.png)

**处理方法**

1. 在控制台查看预计解除时间。
2. 解除前无法恢复推流。
3. 解除后，以新会话开始推流。
4. 长时间直播的条件请在服务控制台确认或[联系我们](https://krnk.org/contact/)。

### 超过输入码率上限

组织总码率超限期间，连续推流满 10 分钟的密钥从最晚开播的开始断开，各停用 1 小时。最近 30 天累计 3 次，整个组织停用 24 小时。均自动解除。

![超过输入码率上限的限制画面（日语）](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-en.png)

**处理方法**

1. 合计所有同时推流编码器的视频与音频码率。
2. 降低每个直播的码率，或结束不需要的同时直播，让组织合计保持在上限以内。
3. 在控制台查看被停止密钥的预计解除时间。
4. 解除后重新连接。必要时[加购码率](/zh-hans/services/streaming-service/nyan-streaming/plans-and-limits/)。

### 其他违反服务条款的行为

违反条款可能停用指定密钥、组织的全部密钥，或相关用户所拥有组织的全部密钥。不会自动解除。请核对通知中的条款，纠正违规行为后[联系我们](https://krnk.org/contact/)。

![违反服务条款的限制画面（日语）](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-en.png)

[Nyan Streaming](https://nyst.live/terms/) / [Nyan Streaming Japan](https://jp.nyst.live/terms/)

## 其他上限

### 同时观看人数

整个组织的同时观看人数达到套餐上限时，会拒绝新观众的连接。已在观看的连接会继续。请腾出名额，或更改套餐／观众附加项。

### 存储容量

组织达到存储上限时，录制会自动停止。直播本身会继续，停止前的录制内容会上传。请删除不需要的存档或媒体，或者增加容量。

### 地区限制

请确认[支持的地区](/zh-hans/services/streaming-service/nyan-streaming/nodes/)和实际观看 URL。日本站点也可能支持海外观看。

## 联系时请提供的信息

- 组织名称和推流密钥的**显示名称**（请勿发送推流机密值）
- 问题发生时间和时区
- 使用的节点／区域及协议（RTMP / RTSP / HLS / WebRTC）
- 控制台显示的错误或限制原因
- 如附上 OBS 统计或日志，请先移除推流机密值和个人信息

## 相关页面

- [如何选择节点](/zh-hans/services/streaming-service/nyan-streaming/nodes/)
- [入门指南](/zh-hans/services/streaming-service/nyan-streaming/getting-started/)
- [支持的编解码器](/zh-hans/services/streaming-service/nyan-streaming/codecs/)
- [套餐、限制与政策](/zh-hans/services/streaming-service/nyan-streaming/plans-and-limits/)
- [控制台使用指南](/zh-hans/services/streaming-service/nyan-streaming/dashboard/)
