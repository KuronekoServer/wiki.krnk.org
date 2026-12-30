---
title: "비디오 플레이어 설정/확인"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 12
---

# 비디오 플레이어 설정

Unity에서 Stream Mode에 사용하는 AVPro Video Player 컴포넌트를 열고 저지연으로 재생하려면 Low Latency를 켜세요.
PC는 RTSPT, Quest는 RTSP 시청 URL로 확인하세요. 아래 이미지는 설정 예시이며 버전에 따라 항목 이름과 기본값이 다를 수 있습니다.

:::note
8채널 공간 음향은 호환 플레이어에서 채널마다 AudioSource를 할당해 월드에 8개 배치합니다. WebRTC 재생은 스테레오입니다.
:::

Public / Group Public에서 VRChat 기본 허용 목록에 없는 시청 URL을 사용할 때는 [VRChat 월드 도메인 설정](/ko/services/streaming-service/nyan-streaming/vrchat-world-domains/)도 완료하세요.

## YamaPlayer

먼저 기본 설정으로 재생해 보세요. 지연이 크면 Low Latency가 켜져 있는지 확인하세요.
![YamaPlayer](https://cdn.krnk.org/kuronekoserver/wiki/nyst/yamaplayer.webp)

BOOTH: https://booth.pm/ja/items/4768863

## iwaSync3

Unity에서 아래 그림의 설정을 열고 Low Latency를 확인하세요.
![iwaSync3](https://cdn.krnk.org/kuronekoserver/wiki/nyst/iwasync.webp)

BOOTH: https://booth.pm/ja/items/2666275

VJ 등에서 resync를 쉽게 추가할 수 있는 도구도 있으니 고려해 보시기 바랍니다.

- BOOTH: https://nmxi.booth.pm/items/4883377
- BOOTH: https://booth.pm/ja/items/7423970

## VizVid

Unity에서 아래 그림의 설정을 열고 Low Latency를 확인하세요.
![VizVid](https://cdn.krnk.org/kuronekoserver/wiki/nyst/vizvid.webp)

BOOTH: https://xtl.booth.pm/items/5056077

## ProTV 3.0

먼저 기본 설정으로 재생해 보세요. 지연이 크면 Low Latency가 켜져 있는지 확인하세요.
https://booth.pm/ja/items/2536209

## USharpVideo

Unity에서 아래 그림의 설정을 열고 Low Latency를 확인하세요.
![USharpVideoPlayer](https://cdn.krnk.org/kuronekoserver/wiki/nyst/usharp.webp)

GitHub: https://github.com/MerlinVR/USharpVideo

## TopazChat Player 3.0 (고급)

아래는 TopazChat Player 스크립트를 수정하는 예입니다. 사용 중인 버전과 설정에 맞는지 확인하세요.

![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz1.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz2.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz3.webp)
![TopazChat](https://cdn.krnk.org/kuronekoserver/wiki/nyst/topaz4.webp)

BOOTH: https://tyounanmoti.booth.pm/items/1752066
