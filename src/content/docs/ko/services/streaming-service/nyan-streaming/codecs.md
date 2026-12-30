---
title: "지원 코덱 목록"
description: "Nyan Streaming(현행 서버)의 송출·시청에서 이용할 수 있는 코덱"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 6
---

# 지원 코덱 목록

영상은 H.264(AVC)로 송출하세요. 서버는 다른 해상도의 영상을 만들기 위해 재인코딩하지 않습니다.

## 방식별 오디오

| 방식 | 송출 | 시청 |
| --- | --- | --- |
| RTMP | AAC / PCM (`pcm_s16le`) | AAC |
| RTSP | AAC / L16 (`pcm_s16be`) | AAC / L16 |
| SRT (MPEG-TS) | AAC | AAC |
| WebRTC | WHIP · Opus | WHEP · Opus |
| HLS | — | AAC |
| MoQ (베타) | — | AAC / Opus |

PCM 입력은 RTSP에서 `pcm_s16be`(L16), RTMP에서 `pcm_s16le`를 사용합니다. PCM으로 들으려면 RTSP를 사용하세요. HLS·RTMP·SRT 재생은 AAC, WebRTC(WHEP)는 Opus를 사용합니다.

효과가 없으면 WHEP에서 WHIP의 원본 Opus를 재생하며 다른 플레이어용 AAC도 만듭니다. AAC 입력은 WHEP용 Opus로 변환합니다.

## 업믹스

스테레오 입력을 업믹스하면 AAC는 5.1(6채널), PCM은 8채널로 출력됩니다. WebRTC는 스테레오입니다. 다채널 지원 플레이어로 확인하세요.

## VRChat에서의 시청에 대해

RTSP / RTSPT · H.264 + AAC / L16
PC에서는 RTSPT, Quest에서는 RTSP를 권장합니다. [비디오 플레이어 설정/확인](/ko/services/streaming-service/nyan-streaming/video-player-settings/)을 참고하세요.
