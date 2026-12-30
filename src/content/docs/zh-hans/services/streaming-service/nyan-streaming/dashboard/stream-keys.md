---
title: "推流密钥与节目播出"
description: "创建推流密钥、连接 URL、录制、转推、音效和节目播出的操作"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 1
---

:::note
**Nyan Streaming Japan 不支持直播录制和文件上传功能。** 本页面关于录制和媒体的说明适用于支持这些功能的 Nyan Streaming 服务。
:::

**推流密钥**用于创建、轮换和删除推流凭据，以及查看可提供给观众的 URL。

![推流密钥列表和频道信号源选择器](/images/nyan-streaming/dashboard/stream-keys.png)

:::note
本页截图中的界面语言为日语。
:::

## 创建密钥

1. 拥有者或副主持人选择 **推流密钥 → 新的密钥**。
2. 在 **说明** 中填写便于辨认的名称。方案按组织设置。
3. 如有需要，在 **连接设置（可选）** 中指定观看密钥、节点和区域，然后点击 **创建**。
4. 打开密钥，选择 **开始直播 → OBS**。

在 **直播准备** 中分别复制 OBS 所需的 **服务器 URL** 和推流密钥。观看 URL 优先显示 RTSPT，不可用时显示 HLS 或 WebRTC。

![密钥详情顶部的直播准备和开始直播选项卡中的 OBS 设置](/images/nyan-streaming/dashboard/stream-key-detail.png)

观看密钥留空时会随机生成。如需自定义值，请使用英文字母、数字、连字符（`-`）和下划线（`_`）。接入机密值始终随机生成。

服务和连接地址请参阅[选择服务和节点](/zh-hans/services/streaming-service/nyan-streaming/nodes/)。

:::caution
若推流密钥泄露，请点击 **复兴** 重新生成并更新推流软件中的密钥。RTSP 和 SRT 推流 URL 也要重新复制。
:::

## 推流与观看地址

在 **直播准备** 中选择 **其他地区和协议** 即可跳到 **开始直播 → OBS** 下的 **流媒体服务器**。选择节点和可用区域，再切换推流协议。请分别复制推流和观看 URL，两者的主机名可能不同。

| 用途 | 显示内容 |
| --- | --- |
| [开始直播](/zh-hans/services/streaming-service/nyan-streaming/streaming-methods/) | RTMP / RTSP / SRT / WHIP |
| [观看 URL](/zh-hans/services/streaming-service/nyan-streaming/viewing-methods/) | HLS / WebRTC (WHEP) / RTSP / RTSPT / RTMP / SRT |
| **当前配额** | 组织的并发观众数与总输入码率、每个密钥的转推目标数及存储配额 |

在页面上选择节点并不会固定推流目标。实际连接目标由输入 OBS 或播放器的 URL 决定。

![流媒体服务器的协议选择、观看 URL 和当前配额](/images/nyan-streaming/dashboard/stream-key-addresses.png)

在普通版截图示例中，OBS 推流地址为 `rtmp://ingress.nyst.live/live`，观看主机为 `stream.nyst.live`。页面只列出可用协议。

截图为 Enterprise 组织的示例。请查看自己组织的 **当前配额**。

## 密钥详情选项卡

| 选项卡 | 内容 |
| --- | --- |
| **开始直播** | OBS / 浏览器推流 (WHIP) |
| **观看** | WebRTC (WHEP) / HLS / MoQ（测试版） |
| **分析** | 按密钥和节点查看观看人数与码率 |
| **录制内容** | Nyan Streaming · [录像](/zh-hans/services/streaming-service/nyan-streaming/dashboard/archives/) |
| **高级设置** | 转推 / 音频效果 / HLS 设置（获批后） |

![观看选项卡中的 WebRTC、HLS 和 MoQ（测试版）播放选项](/images/nyan-streaming/dashboard/stream-key-watch.png)

### 高级设置 → 转推

点击 **添加目的地**，填写外部 RTMP 目标名称和 URL，开启 **转发设置**。使用该密钥推流时会自动转发至已启用的目标。

![转推目标添加按钮和转发设置开关](/images/nyan-streaming/dashboard/stream-key-restream.png)

### 高级设置 → 音频效果

调整 EQ、混响、自动音量、压缩器、限幅器和上混。直播中操作请参阅[直播调音台](/zh-hans/services/streaming-service/nyan-streaming/live-mixer/)。

可在 **我的预设** 中为当前设置命名并保存，以便日后加载。

![音频效果中的我的预设、前置放大器和均衡器](/images/nyan-streaming/dashboard/stream-key-audio.png)

### HLS 设置

付费套餐的拥有者或副主持人可在 **设置 → 总 → 申请使用 HLS 设置** 中申请。获批后才会显示 **高级设置 → HLS 设置**。可设置分片时长、播放列表中的分片数和起播位置。留空使用默认值，下次开始 HLS 直播时生效。

## 频道输出（节目播出）

Pro 和 Enterprise 启用频道功能后，可在保持组织共用 URL 不变的情况下切换直播源密钥。存储配额明确设为 0 的组织无法使用。

- 选择密钥，或选择**已停止**。
- 在新视频的关键帧处切换。
- 切换前后请使用相同的分辨率、帧率、编解码器和音频设置。

## 密钥被暂停时

请在列表查看原因。可自动解除的限制会显示解除时间。[故障排除](/zh-hans/services/streaming-service/nyan-streaming/troubleshooting/)

## 相关页面

- [推流方式](/zh-hans/services/streaming-service/nyan-streaming/streaming-methods/)
- [观看方式](/zh-hans/services/streaming-service/nyan-streaming/viewing-methods/)
- [支持的编解码器](/zh-hans/services/streaming-service/nyan-streaming/codecs/)
- [套餐与限制](/zh-hans/services/streaming-service/nyan-streaming/plans-and-limits/)
