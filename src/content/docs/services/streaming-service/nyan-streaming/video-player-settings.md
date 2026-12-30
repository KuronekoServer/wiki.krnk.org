---
title: "ビデオプレイヤーの設定/確認"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 12
---

# Video Playerの設定について

AVPro を使う場合は、Unity で Stream Mode 用の AVPro Video Player コンポーネントを開き、低遅延で再生するには Low Latency を有効にします。
PC は RTSPT、Quest は RTSP の視聴 URL で確認します。以下の画像は設定例です。プレイヤーの版によって項目名や初期値が異なります。

:::note
8ch の空間音声を使うには、対応プレイヤーで各チャンネルを別々の AudioSource に割り当て、ワールドに 8 個配置します。WebRTC 視聴はステレオです。
:::

Public / Group Public で標準許可リストにない視聴 URL を使う場合は、[VRChatワールドのドメイン設定](/services/streaming-service/nyan-streaming/vrchat-world-domains/)も行ってください。

## YamaPlayer

まず初期設定で再生し、遅延が大きい場合は Low Latency が有効か確認します。
![YamaPlayer](https://cdn.krnk.org/kuronekoserver/wiki/nyst/yamaplayer.webp)

BOOTH: https://booth.pm/ja/items/4768863

## iwaSync3

Unity で下図の設定を開き、Low Latency を確認します。

![iwaSync3](https://cdn.krnk.org/kuronekoserver/wiki/nyst/iwasync.webp)

BOOTH: https://booth.pm/ja/items/2666275

また、ユーザーが簡単にresyncを追加できるものもあるようですので、VJ等をされる方はご利用を検討してみてはいかがでしょうか。

- BOOTH: https://nmxi.booth.pm/items/4883377
- BOOTH: https://booth.pm/ja/items/7423970

## VizVid

Unity で下図の設定を開き、Low Latency を確認します。

![VizVid](https://cdn.krnk.org/kuronekoserver/wiki/nyst/vizvid.webp)

BOOTH: https://xtl.booth.pm/items/5056077

## ProTV 3.0

まず初期設定で再生し、遅延が大きい場合は Low Latency が有効か確認します。
https://booth.pm/ja/items/2536209

## USharpVideo

Unity で下図の設定を開き、Low Latency を確認します。

![USharpVideoPlayer](https://cdn.krnk.org/kuronekoserver/wiki/nyst/usharp.webp)

GitHub: https://github.com/MerlinVR/USharpVideo

## TopazChat Player 3.0 (高度)

以下は TopazChat Player のスクリプトを調整する例です。お使いの版と設定が一致するか確認してください。

![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz1.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz2.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz3.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz4.webp)

BOOTH: https://tyounanmoti.booth.pm/items/1752066
