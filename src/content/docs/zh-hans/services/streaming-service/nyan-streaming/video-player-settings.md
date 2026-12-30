---
title: "视频播放器设置与检查"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 12
---

# Video Player 设置

使用 AVPro 时，在 Unity 中打开用于 Stream Mode 的 AVPro Video Player 组件，启用 Low Latency 即可降低播放延迟。
PC 请测试 RTSPT，Quest 请测试 RTSP 观看 URL。下图为设置示例，选项名称和默认值可能因播放器版本而异。

:::note
使用 8 声道空间音频时，请在兼容播放器中为每个声道分配独立的 AudioSource，在世界中放置 8 个。WebRTC 播放为立体声。
:::

在 Public / Group Public 中使用不在标准允许列表内的观看 URL 时，还需要进行 [VRChat 世界域名设置](/zh-hans/services/streaming-service/nyan-streaming/vrchat-world-domains/)。

## YamaPlayer

先使用默认设置播放。如果延迟较大，请检查是否已启用 Low Latency。
![YamaPlayer](https://cdn.krnk.org/kuronekoserver/wiki/nyst/yamaplayer.webp)

BOOTH：https://booth.pm/ja/items/4768863

## iwaSync3

在 Unity 中打开下图所示的设置，检查 Low Latency 选项。

![iwaSync3](https://cdn.krnk.org/kuronekoserver/wiki/nyst/iwasync.webp)

BOOTH：https://booth.pm/ja/items/2666275

此外，也有一些工具可以让用户方便地添加 resync；进行 VJ 等活动的用户可以考虑使用。

- BOOTH：https://nmxi.booth.pm/items/4883377
- BOOTH：https://booth.pm/ja/items/7423970

## VizVid

在 Unity 中打开下图所示的设置，检查 Low Latency 选项。

![VizVid](https://cdn.krnk.org/kuronekoserver/wiki/nyst/vizvid.webp)

BOOTH：https://xtl.booth.pm/items/5056077

## ProTV 3.0

先使用默认设置播放。如果延迟较大，请检查是否已启用 Low Latency。
https://booth.pm/ja/items/2536209

## USharpVideo

在 Unity 中打开下图所示的设置，检查 Low Latency 选项。

![USharpVideoPlayer](https://cdn.krnk.org/kuronekoserver/wiki/nyst/usharp.webp)

GitHub：https://github.com/MerlinVR/USharpVideo

## TopazChat Player 3.0（高级）

以下是修改 TopazChat Player 脚本的示例。请先确认是否适用于你的版本和配置。

![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz1.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz2.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz3.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz4.webp)

BOOTH：https://tyounanmoti.booth.pm/items/1752066
