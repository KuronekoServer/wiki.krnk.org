---
title: "影片播放器設定與檢查"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 12
---

# Video Player 設定

使用 AVPro 時，請在 Unity 中開啟 Stream Mode 使用的 AVPro Video Player 元件，啟用 Low Latency 以降低播放延遲。
PC 請測試 RTSPT，Quest 請測試 RTSP 觀看 URL。下圖為設定範例，選項名稱和預設值可能因播放器版本而異。

:::note
使用 8 聲道空間音訊時，請在相容播放器中為各聲道分配獨立的 AudioSource，在世界中放置 8 個。WebRTC 播放為立體聲。
:::

在 Public / Group Public 中使用不在標準允許列表內的觀看 URL 時，還需要進行 [VRChat 世界域名設定](/zh-hant/services/streaming-service/nyan-streaming/vrchat-world-domains/)。

## YamaPlayer

先使用預設值播放。如果延遲較高，請檢查是否已啟用 Low Latency。
![YamaPlayer](https://cdn.krnk.org/kuronekoserver/wiki/nyst/yamaplayer.webp)

BOOTH：https://booth.pm/ja/items/4768863

## iwaSync3

在 Unity 中開啟下圖所示的設定，檢查 Low Latency 選項。

![iwaSync3](https://cdn.krnk.org/kuronekoserver/wiki/nyst/iwasync.webp)

BOOTH：https://booth.pm/ja/items/2666275

此外，也有一些工具可以讓使用者方便地添加 resync；進行 VJ 等活動的使用者可以考慮使用。

- BOOTH：https://nmxi.booth.pm/items/4883377
- BOOTH：https://booth.pm/ja/items/7423970

## VizVid

在 Unity 中開啟下圖所示的設定，檢查 Low Latency 選項。

![VizVid](https://cdn.krnk.org/kuronekoserver/wiki/nyst/vizvid.webp)

BOOTH：https://xtl.booth.pm/items/5056077

## ProTV 3.0

先使用預設值播放。如果延遲較高，請檢查是否已啟用 Low Latency。
https://booth.pm/ja/items/2536209

## USharpVideo

在 Unity 中開啟下圖所示的設定，檢查 Low Latency 選項。

![USharpVideoPlayer](https://cdn.krnk.org/kuronekoserver/wiki/nyst/usharp.webp)

GitHub：https://github.com/MerlinVR/USharpVideo

## TopazChat Player 3.0（高級）

以下是修改 TopazChat Player 指令碼的範例。請先確認是否適用於你的版本和設定。

![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz1.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz2.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz3.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz4.webp)

BOOTH：https://tyounanmoti.booth.pm/items/1752066
