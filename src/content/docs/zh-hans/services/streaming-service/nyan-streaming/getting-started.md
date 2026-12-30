---
title: "入门指南"
description: "从选择节点和推流密钥，到通过 OBS 推流并在浏览器及 VRChat 中检查播放"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 2
---

:::note
**Nyan Streaming Japan 不支持直播录制和文件上传功能。** 本页面关于录制和媒体的说明适用于支持这些功能的 Nyan Streaming 服务。
:::

:::note
Nyan Streaming 免费服务器 `free.nyst.live` 无需注册控制台即可使用。Nyan Streaming 使用 [dash.nyst.live](https://dash.nyst.live/)，Nyan Streaming Japan 使用 [dash.jp.nyst.live](https://dash.jp.nyst.live/)。请确认适用于所用服务和合同的推流与观看 URL。
:::

# 入门指南

本页依次说明如何在 Nyan Streaming 控制台中创建推流密钥、从 OBS Studio 推流，以及实际检查播放效果。

## 事先准备

- [dash.nyst.live](https://dash.nyst.live/) / [dash.jp.nyst.live](https://dash.jp.nyst.live/)
- OBS Studio 等支持使用 H.264 / AAC 进行 RTMP 推流的软件
- 用于管理直播的组织（团队）

首次登录出现 **同意服务条款** 时，请阅读服务条款和隐私政策，勾选后点击 **同意并继续**。拒绝将退出登录。条款更新后可能需要再次同意。

登录后，请通过左上角的团队切换菜单选择要操作的组织。套餐上限、推流密钥、观看 URL 和录制等均按组织管理。

## 1. 创建推流密钥

1. 拥有者或副主持人选择 **推流密钥 → 新的密钥**。
2. 在 **说明** 中填写便于辨认的名称。方案按组织设置。
3. 如有需要，在 **连接设置（可选）** 中指定观看密钥、节点和区域，然后点击 **创建**。
4. 打开密钥，选择 **开始直播 → OBS**。

:::note
**推流密钥（机密值）**与观看 URL 中的**观看密钥**不同。只向观众分享观看 URL。
:::

## 2. 确认推流目标

### 如何选择节点

在 **直播准备** 中分别复制 OBS 所需的 **服务器 URL** 和推流密钥。观看 URL 优先显示 RTSPT，不可用时显示 HLS 或 WebRTC。

| OBS 项目 | 从控制台复制的值 |
| --- | --- |
| 服务器 | RTMP 推流（接入）URL |
| 推流密钥 | 推流密钥／机密值 |

:::caution
请像保护密码一样保护推流密钥。不要发送给第三方，也不要让其出现在直播画面或截图中。如发生泄露，请从控制台重新生成。
:::

## 3. 设置 OBS Studio

打开 OBS Studio 的**设置 → 直播**，按以下方式设置。

| 项目 | 设置 |
| --- | --- |
| 服务 | 自定义 |
| 服务器 | 控制台的 RTMP URL |
| 推流密钥 | 控制台中的推流机密值 |
| 视频编码器 | H.264（AVC） |
| 音频编码器 | AAC |
| 码率控制 | 推荐 CBR |
| 视频码率 | 初始建议 1,000～1,500 kbps，并保证组织合计不超过套餐上限 |
| 关键帧间隔 | 推荐 1 秒 |

使用 WebRTC 观看时，将 B 帧设为 0。

:::caution
输入码率上限按**组织内所有同时直播的流的合计**计算，而不是按单个直播计算。多路推流时，请确保合计不超过上限。
:::

## 4. 开始推流并检查

1. 在 OBS Studio 中点击**开始直播**。
2. 在控制面板中确认该密钥显示输入码率。
3. 在 **观看 → WebRTC / HLS / MoQ（测试版）** 中检查画面和声音。
4. 在 VRChat 中使用 **其他地区和协议** 的 RTSPT（PC）或 RTSP（Quest）观看 URL。

优先考虑低延迟时适合使用 RTSP 或 WebRTC (WHEP)，优先考虑浏览器兼容性时适合使用 HLS。VRChat 各播放器的设置请参阅[视频播放器设置与检查](/zh-hans/services/streaming-service/nyan-streaming/video-player-settings/)。

## 5. 结束直播

在 OBS 中停止推流，确认输入已停止。若启用了录制，请在处理完成后打开 **录像**。

## 仅使用浏览器推流

在 **开始直播 → 浏览器推流** 中允许使用麦克风和摄像头或共享屏幕，通过 WHIP 推流。

## 遇到问题时

无法开始推流、没有视频或音频，或直播中途切换到限制画面时，请参阅[故障排除](/zh-hans/services/streaming-service/nyan-streaming/troubleshooting/)。

## 相关页面

- [如何选择节点](/zh-hans/services/streaming-service/nyan-streaming/nodes/)
- [推流方式（接入）](/zh-hans/services/streaming-service/nyan-streaming/streaming-methods/)
- [观看方式（播放）](/zh-hans/services/streaming-service/nyan-streaming/viewing-methods/)
- [套餐、限制与政策](/zh-hans/services/streaming-service/nyan-streaming/plans-and-limits/)
- [控制台使用指南](/zh-hans/services/streaming-service/nyan-streaming/dashboard/)
