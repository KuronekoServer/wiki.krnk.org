---
title: "观看方式（播放）"
description: "HLS / RTSP / RTSPT / RTMP / WebRTC (WHEP) / SRT / MoQ（测试版）"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 5
---

:::note
Nyan Streaming 免费服务器 `free.nyst.live` 无需注册控制台即可使用。Nyan Streaming 使用 [dash.nyst.live](https://dash.nyst.live/)，Nyan Streaming Japan 使用 [dash.jp.nyst.live](https://dash.jp.nyst.live/)。请确认适用于所用服务和合同的推流与观看 URL。
:::

# 观看方式（播放）

在 **推流密钥** 中打开密钥，选择 **直播准备 → 其他地区和协议**，跳到 **流媒体服务器**。以下为默认端口示例。将 `HOST` 替换为对应协议的地址，以界面显示的 URL 为准。

## 查看观看 URL

`ORG` 是组织短名称，`VIEW` 是观看密钥。免注册的 Free 服务器只使用直播名称。

:::note
只分享观看 URL。重新生成推流密钥不会更改观看密钥。
:::

## HLS

- HTTPS (443) · TS: `https://HOST/ORG/VIEW/index.m3u8`
- fMP4: `https://HOST/ORG/VIEW/index.fmp4.m3u8`
- Free: `https://free.nyst.live/NAME/index.m3u8`

使用 Safari、VLC 或支持 hls.js 的播放器打开。多画质自动切换使用 `master.m3u8` 或 `master.fmp4.m3u8`。

### 固定画质

控制面板不显示固定画质 URL。以 720p 为例，替换末尾文件名即可。

- `https://HOST/ORG/VIEW/720p.m3u8`
- `https://HOST/ORG/VIEW/720p.fmp4.m3u8`

直播必须提供指定高度的视频。单画质仅支持原始高度。缺少该画质或中继节点返回 404 时，请改用普通 URL。

## RTSP / RTSPT (554)

- `rtsp://HOST/ORG/VIEW`
- TCP: `rtspt://HOST/ORG/VIEW`
- Free · PC: `rtspt://free.nyst.live/NAME`
- Free · Quest: `rtsp://free.nyst.live/NAME`

[VRChat · AVPro](/zh-hans/services/streaming-service/nyan-streaming/video-player-settings/) · [Video Player Allowed Domains](/zh-hans/services/streaming-service/nyan-streaming/vrchat-world-domains/)

## RTMP (1935/TCP)

`rtmp://HOST/ORG/VIEW`

## SRT (9000/UDP)

`srt://HOST:9000?mode=caller&transtype=live&streamid=read:ORG/VIEW`

将观看 URL 粘贴到 SRT 播放器。`read:` 后是组织短名称和观看密钥。

## WebRTC (WHEP) / MoQ（测试版）

- WHEP: `https://HOST:8443/whep/ORG/VIEW`
- Free: `https://free.nyst.live:8443/?name=NAME`

在密钥详情的 **观看** 中选择 WebRTC、HLS 或 **MoQ（测试版）**。MoQ 需要浏览器和节点支持。无法播放时请切换到 WebRTC 或 HLS。

## 观看直播

- Nyan Streaming: `https://dash.nyst.live/watch/ORG/VIEW`
- Nyan Streaming Japan: `https://dash.jp.nyst.live/watch/ORG/VIEW`

观众可在浏览器打开这些页面。频道请省略 `/VIEW`。可用 `?protocol=auto`、`?protocol=webrtc`、`?protocol=moq` 或 `?protocol=hls` 选择播放方式。

MoQ 使用 WebTransport（默认 UDP 443）或 WebSocket（HTTPS 443）。

## 频道

频道播放省略观看密钥。切换直播源时 URL 不变。

`https://HOST/ORG/index.m3u8`

## 相关页面

- [如何选择节点](/zh-hans/services/streaming-service/nyan-streaming/nodes/)
- [支持的编解码器](/zh-hans/services/streaming-service/nyan-streaming/codecs/)
- [视频播放器设置与检查](/zh-hans/services/streaming-service/nyan-streaming/video-player-settings/)
