---
title: "推流方式（接入）"
description: "RTMP / RTSP / WHIP / SRT (MPEG-TS) · OBS · 浏览器推流"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 4
---

:::note
Nyan Streaming 免费服务器 `free.nyst.live` 无需注册控制台即可使用。Nyan Streaming 使用 [dash.nyst.live](https://dash.nyst.live/)，Nyan Streaming Japan 使用 [dash.jp.nyst.live](https://dash.jp.nyst.live/)。请确认适用于所用服务和合同的推流与观看 URL。
:::

# 推流方式（接入）

使用 WebRTC 观看时，在 OBS 中选择 H.264，设置 **B 帧为 0、关键帧间隔为 1 秒**。视频可先用 1,000–1,500 kbps，包含音频的总输入码率须在上限以内。

## 查看推流地址和推流密钥

在 **推流密钥** 中打开密钥，选择 **直播准备 → 其他地区和协议**，跳到 **流媒体服务器**。以下为默认端口示例。将 `HOST` 替换为对应协议的地址，以界面显示的 URL 为准。

服务和连接地址请参阅[选择服务和节点](/zh-hans/services/streaming-service/nyan-streaming/nodes/)。

:::caution
请勿分享推流密钥。如有泄露，请重新生成并更新推流软件设置。
:::

## RTMP（OBS 等）

支持从 OBS Studio 等常见直播软件推流。

- OBS → RTMP (`1935/TCP`) → `rtmp://HOST/live`
- H.264 + AAC / `pcm_s16le`

`live` 是应用名示例。在 OBS 的串流密钥栏单独粘贴推流密钥。免注册的 [Free 工具](https://nyst.live/tools/) 使用 `rtmp://free.nyst.live/live` 和直播名称。

我们提供可简便地为 OBS 设置低延迟的配置文件。请使用[低延迟 OBS 配置文件](/zh-hans/services/streaming-service/nyan-streaming/obs-profile/)。

## WebRTC（WHIP）

在 OBS 中选择 WHIP，服务器填 `https://HOST:8443/whip`，Bearer 令牌填推流密钥。使用 H.264 视频和 Opus 音频。

## 浏览器推流

在 **开始直播 → 浏览器推流** 选择摄像头或共享屏幕及麦克风，并在浏览器中授权。

使用 Free 浏览器推流时，请在[工具](https://nyst.live/tools/)中设置直播名称并打开 `https://free.nyst.live:8443/?name=NAME`。

## RTSP（推送）

可从监控摄像头或部分设备通过 RTSP 推送（ANNOUNCE → RECORD）直接推流。

- `rtsp://HOST:554/SECRET`
- H.264 + AAC / `pcm_s16be` (L16)

## SRT (MPEG-TS)

在 SRT 推流软件中选择 Caller，复制完整推流 URL。默认使用 UDP 9000、H.264 视频和 AAC 音频。

`srt://HOST:9000?mode=caller&transtype=live&latency=120&streamid=%23%21%3A%3Ar%3DSECRET%2Cm%3Dpublish`

:::caution
`SECRET` 表示推流密钥。RTSP 和 SRT 推流 URL 包含密钥，请勿分享给观众。
:::

## 多轨推流（Enhanced Broadcasting）

多轨直播由 OBS 编码并发送多种画质的 H.264 视频，供 HLS 自动切换画质（ABR）。

## 常见注意事项

- **没有视频／没有声音**：请检查编解码器。视频通常使用 H.264，音频通常使用 AAC。详情请参阅[支持的编解码器](/zh-hans/services/streaming-service/nyan-streaming/codecs/)。
- **直播突然断开**：请确认是否达到连续直播时长或码率上限。详情请参阅[套餐、限制与政策](/zh-hans/services/streaming-service/nyan-streaming/plans-and-limits/)。
