---
title: "시청 방법(재생)"
description: "HLS / RTSP / RTSPT / RTMP / WebRTC (WHEP) / SRT / MoQ (베타)"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 5
---

:::note
Nyan Streaming 무료 서버 `free.nyst.live`는 대시보드 가입 없이 이용할 수 있습니다. Nyan Streaming은 [dash.nyst.live](https://dash.nyst.live/), Nyan Streaming Japan은 [dash.jp.nyst.live](https://dash.jp.nyst.live/)를 사용합니다. 서비스와 계약에 맞는 송출·시청 URL을 확인하세요.
:::

# 시청 방법(재생)

**스트림 키**에서 키를 열고 **방송 준비 → 다른 지역 및 프로토콜**을 선택하면 **방송 서버**로 이동합니다. 예시는 기본 포트 기준입니다. `HOST`에는 방식별 접속 주소를 넣고 화면에 표시된 URL을 우선 사용하세요.

## 시청 URL 확인

`ORG`는 조직 슬러그, `VIEW`는 시청 키입니다. 가입이 필요 없는 Free 서버에서는 대신 방송 이름만 씁니다.

:::note
시청 URL만 공유하세요. 송출 비밀 키를 다시 생성해도 시청 키는 바뀌지 않습니다.
:::

## HLS

- HTTPS (443) · TS: `https://HOST/ORG/VIEW/index.m3u8`
- fMP4: `https://HOST/ORG/VIEW/index.fmp4.m3u8`
- Free: `https://free.nyst.live/NAME/index.m3u8`

Safari, VLC 또는 hls.js 지원 플레이어로 엽니다. 여러 화질을 자동 전환하려면 `master.m3u8` 또는 `master.fmp4.m3u8`를 사용하세요.

### 화질 고정

고정 URL은 대시보드에 표시되지 않습니다. 720p의 경우 마지막 파일 이름을 다음과 같이 바꿉니다.

- `https://HOST/ORG/VIEW/720p.m3u8`
- `https://HOST/ORG/VIEW/720p.fmp4.m3u8`

해당 높이의 영상이 있어야 합니다. 단일 화질은 원본 높이만 지원합니다. 해당 화질이 없거나 중계 서버에서 404가 나오면 일반 URL로 돌아가세요.

## RTSP / RTSPT (554)

- `rtsp://HOST/ORG/VIEW`
- TCP: `rtspt://HOST/ORG/VIEW`
- Free · PC: `rtspt://free.nyst.live/NAME`
- Free · Quest: `rtsp://free.nyst.live/NAME`

[VRChat · AVPro](/ko/services/streaming-service/nyan-streaming/video-player-settings/) · [Video Player Allowed Domains](/ko/services/streaming-service/nyan-streaming/vrchat-world-domains/)

## RTMP (1935/TCP)

`rtmp://HOST/ORG/VIEW`

## SRT (9000/UDP)

`srt://HOST:9000?mode=caller&transtype=live&streamid=read:ORG/VIEW`

SRT 플레이어에 시청 URL을 붙여 넣습니다. `read:` 다음에는 조직 슬러그와 시청 키를 씁니다.

## WebRTC (WHEP) / MoQ (베타)

- WHEP: `https://HOST:8443/whep/ORG/VIEW`
- Free: `https://free.nyst.live:8443/?name=NAME`

키 상세의 **시청**에서 WebRTC, HLS 또는 **MoQ (베타)**를 선택하세요. MoQ는 브라우저와 노드가 모두 지원해야 합니다. 재생되지 않으면 WebRTC나 HLS로 전환하세요.

## 라이브 시청

- Nyan Streaming: `https://dash.nyst.live/watch/ORG/VIEW`
- Nyan Streaming Japan: `https://dash.jp.nyst.live/watch/ORG/VIEW`

시청자가 브라우저로 열 수 있는 페이지입니다. 채널에서는 `/VIEW`를 생략합니다. `?protocol=auto`, `?protocol=webrtc`, `?protocol=moq`, `?protocol=hls`로 재생 방식을 선택합니다.

MoQ는 WebTransport(기본 UDP 443) 또는 WebSocket(HTTPS 443)을 사용합니다.

## 채널

채널 송출은 시청 키를 생략합니다. 송출 원본이 바뀌어도 URL은 같습니다.

`https://HOST/ORG/index.m3u8`

## 관련 페이지

- [노드 선택 가이드](/ko/services/streaming-service/nyan-streaming/nodes/)
- [지원 코덱 목록](/ko/services/streaming-service/nyan-streaming/codecs/)
- [비디오 플레이어 설정/확인](/ko/services/streaming-service/nyan-streaming/video-player-settings/)
