---
title: "송출 방법(인제스트)"
description: "RTMP / RTSP / WHIP / SRT (MPEG-TS) · OBS · 브라우저 송출"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 4
---

:::note
Nyan Streaming 무료 서버 `free.nyst.live`는 대시보드 가입 없이 이용할 수 있습니다. Nyan Streaming은 [dash.nyst.live](https://dash.nyst.live/), Nyan Streaming Japan은 [dash.jp.nyst.live](https://dash.jp.nyst.live/)를 사용합니다. 서비스와 계약에 맞는 송출·시청 URL을 확인하세요.
:::

# 송출 방법(인제스트)

WebRTC로 시청할 때는 OBS의 H.264 설정에서 **B 프레임 0, 키프레임 간격 1초**로 지정하세요. 영상은 1,000–1,500 kbps로 시작하고 오디오를 포함한 총 입력량을 상한 이내로 유지하세요.

## 송출 주소와 스트림 키 확인

**스트림 키**에서 키를 열고 **방송 준비 → 다른 지역 및 프로토콜**을 선택하면 **방송 서버**로 이동합니다. 예시는 기본 포트 기준입니다. `HOST`에는 방식별 접속 주소를 넣고 화면에 표시된 URL을 우선 사용하세요.

서비스와 접속 주소는 [서비스와 노드 선택](/ko/services/streaming-service/nyan-streaming/nodes/)을 확인하세요.

:::caution
송출 비밀 키를 공유하지 마세요. 유출되면 키를 재생성하고 송출 설정을 갱신하세요.
:::

## RTMP(OBS 등)

일반적인 송출 소프트웨어(OBS Studio 등)로부터의 송출을 지원합니다.

- OBS → RTMP (`1935/TCP`) → `rtmp://HOST/live`
- H.264 + AAC / `pcm_s16le`

`live`는 앱 이름의 예입니다. OBS 스트림 키 칸에는 송출 비밀 키를 따로 붙여 넣습니다. 가입이 필요 없는 [Free 도구](https://nyst.live/tools/)에서는 `rtmp://free.nyst.live/live`와 방송 이름을 씁니다.

OBS 를 간편하게 저지연 설정으로 만들 수 있는 프로필을 배포하고 있습니다. [저지연 OBS 프로필](/ko/services/streaming-service/nyan-streaming/obs-profile/) 을 이용하세요.

## WebRTC(WHIP)

OBS에서 WHIP를 선택하고 서버에는 `https://HOST:8443/whip`, 베어러 토큰에는 송출 비밀 키를 입력합니다. 영상은 H.264, 오디오는 Opus입니다.

## 브라우저 송출

**방송하기 → 브라우저 송출**에서 카메라 또는 공유 화면과 마이크를 선택하고 브라우저에서 접근을 허용하세요.

Free 브라우저 송출은 [도구](https://nyst.live/tools/)에서 방송 이름을 정하고 `https://free.nyst.live:8443/?name=NAME`을 엽니다.

## RTSP(푸시)

감시 카메라나 일부 장비로부터 RTSP 의 푸시 송출(ANNOUNCE → RECORD)로 직접 송출할 수 있습니다.

- `rtsp://HOST:554/SECRET`
- H.264 + AAC / `pcm_s16be` (L16)

## SRT (MPEG-TS)

SRT 송출 소프트웨어에서 Caller를 선택하고 송출 URL 전체를 복사하세요. 기본 포트는 UDP 9000이며 영상은 H.264, 오디오는 AAC입니다.

`srt://HOST:9000?mode=caller&transtype=live&latency=120&streamid=%23%21%3A%3Ar%3DSECRET%2Cm%3Dpublish`

:::caution
`SECRET`은 송출 비밀 키입니다. 이 키가 포함된 RTSP·SRT 송출 URL을 시청자에게 공유하지 마세요.
:::

## 멀티트랙 송출(Enhanced Broadcasting)

멀티트랙 방송에서는 OBS가 여러 화질의 H.264 영상을 만들어 전송하고 HLS에서 화질을 자동 전환합니다(ABR).

## 자주 있는 주의점

- **영상이 표시되지 않음/소리가 나오지 않음**: 코덱을 확인하세요. 영상은 H.264, 음성은 AAC 가 기본입니다. 자세한 내용은 [지원 코덱 목록](/ko/services/streaming-service/nyan-streaming/codecs/).
- **송출이 갑자기 끊김**: 연속 송출 시간이나 비트레이트의 상한에 도달하지 않았는지 확인하세요. 자세한 내용은 [요금제·제한·정책](/ko/services/streaming-service/nyan-streaming/plans-and-limits/).
