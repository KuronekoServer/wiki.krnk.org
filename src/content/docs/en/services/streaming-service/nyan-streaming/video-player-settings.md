---
title: "Video Player Settings / Checks"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 12
---

# Video Player Settings

In Unity, open the AVPro Video Player component used for Stream Mode and enable Low Latency for low-latency playback.
Test the RTSPT playback URL on PC and RTSP on Quest. The screenshots are examples. Labels and defaults vary by player version.

:::note
For 8-channel spatial audio, use a compatible player and place 8 AudioSources in the world, one per channel. WebRTC playback is stereo.
:::

When using a playback URL outside VRChat's default allowlist in Public / Group Public, also complete the [VRChat World Domain Settings](/en/services/streaming-service/nyan-streaming/vrchat-world-domains/).

## YamaPlayer

Try the default settings first. If the delay is noticeable, check that Low Latency is enabled.
![YamaPlayer](https://cdn.krnk.org/kuronekoserver/wiki/nyst/yamaplayer.webp)

BOOTH: https://booth.pm/ja/items/4768863

## iwaSync3

In Unity, check Low Latency in the settings shown below.
![iwaSync3](https://cdn.krnk.org/kuronekoserver/wiki/nyst/iwasync.webp)

BOOTH: https://booth.pm/ja/items/2666275

You may consider resync tools useful for VJs.

- BOOTH: https://nmxi.booth.pm/items/4883377
- BOOTH: https://booth.pm/ja/items/7423970

## VizVid

In Unity, check Low Latency in the settings shown below.
![VizVid](https://cdn.krnk.org/kuronekoserver/wiki/nyst/vizvid.webp)

BOOTH: https://xtl.booth.pm/items/5056077

## ProTV 3.0

Try the default settings first. If the delay is noticeable, check that Low Latency is enabled.
https://booth.pm/ja/items/2536209

## USharpVideo

In Unity, check Low Latency in the settings shown below.
![USharpVideoPlayer](https://cdn.krnk.org/kuronekoserver/wiki/nyst/usharp.webp)

GitHub: https://github.com/MerlinVR/USharpVideo

## TopazChat Player 3.0 (Advanced)

These examples show script changes for TopazChat Player. Check that they apply to your version and setup.

![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz1.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz2.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz3.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz4.webp)

BOOTH: https://tyounanmoti.booth.pm/items/1752066
