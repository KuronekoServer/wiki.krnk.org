---
title: "시작 가이드"
description: "노드와 스트림 키 선택부터 OBS 송출, 브라우저·VRChat 재생 확인까지"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 2
---

:::note
**Nyan Streaming Japan에서는 방송 녹화와 파일 업로드 기능를 이용할 수 없습니다.** 이 페이지의 녹화 및 미디어 설명은 이를 지원하는 Nyan Streaming 기능에 관한 것입니다.
:::

:::note
Nyan Streaming 무료 서버 `free.nyst.live`는 대시보드 가입 없이 이용할 수 있습니다. Nyan Streaming은 [dash.nyst.live](https://dash.nyst.live/), Nyan Streaming Japan은 [dash.jp.nyst.live](https://dash.jp.nyst.live/)를 사용합니다. 서비스와 계약에 맞는 송출·시청 URL을 확인하세요.
:::

# 시작 가이드

이 페이지에서는 Nyan Streaming 대시보드에서 스트림 키를 만들고 OBS Studio에서 송출한 뒤 브라우저 또는 VRChat에서 재생을 확인하는 과정을 설명합니다.

## 준비 사항

- [dash.nyst.live](https://dash.nyst.live/) / [dash.jp.nyst.live](https://dash.jp.nyst.live/)
- RTMP로 H.264 / AAC 송출이 가능한 OBS Studio 등의 소프트웨어
- 송출을 관리할 조직(팀)

처음 로그인할 때 **이용약관 동의** 화면이 나오면 약관과 개인정보 처리방침을 읽고 체크한 뒤 **동의하고 계속**를 누르세요. 동의하지 않으면 로그아웃됩니다. 약관 개정 시 다시 동의해야 할 수 있습니다.

로그인한 뒤 왼쪽 위의 팀 전환 메뉴에서 작업할 조직을 선택하세요. 요금제 상한, 스트림 키, 시청 URL, 녹화는 조직 단위로 관리됩니다.

## 1. 스트림 키 만들기

1. 소유자 또는 서브오너 권한으로 **스트림 키 → 새 키**를 선택합니다.
2. **설명**에 알아보기 쉬운 이름을 입력합니다. 플랜은 조직 단위입니다.
3. 필요하면 **연결 설정 (선택 사항)**에서 시청 키, 노드, 리전을 지정한 뒤 **생성**을 누릅니다.
4. 키를 열고 **방송하기 → OBS**를 선택합니다.

:::note
**송출용 스트림 키(시크릿)**와 시청 URL에 포함되는 **시청 키**는 서로 다른 값입니다. 시청자에게는 시청 URL만 공유하세요.
:::

## 2. 송출 정보를 확인하기

### 노드 선택 방법

**방송 준비**에서 OBS용 **서버 URL**과 스트림 키를 따로 복사하세요. 시청 URL은 RTSPT가 우선이며 사용할 수 없으면 HLS나 WebRTC가 표시됩니다.

| OBS 항목  | 대시보드에서 복사할 값    |
| --------- | ------------------------- |
| 서버      | RTMP 인제스트 URL         |
| 스트림 키 | 송출용 스트림 키 / 시크릿 |

:::caution
송출용 스트림 키는 비밀번호처럼 취급하세요. 다른 사람에게 보내거나 방송 화면·스크린샷에 노출하지 마세요. 유출된 경우 대시보드에서 키를 재생성하세요.
:::

## 3. OBS Studio 설정하기

OBS Studio에서 **설정 → 방송**을 열고 다음과 같이 설정합니다.

| 항목              | 설정                                                                      |
| ----------------- | ------------------------------------------------------------------------- |
| 서비스            | 사용자 지정                                                               |
| 서버              | 대시보드의 RTMP URL                                                       |
| 스트림 키         | 대시보드의 송출용 시크릿                                                  |
| 비디오 인코더     | H.264 (AVC)                                                               |
| 오디오 인코더     | AAC                                                                       |
| 레이트 제어       | CBR 권장                                                                  |
| 비디오 비트레이트 | 우선 1,000~1,500 kbps 정도로 시작하고 조직 합계를 요금제 상한 이내로 유지 |
| 키프레임 간격     | 1초 권장                                                                  |

WebRTC로 시청하려면 B 프레임을 0으로 설정하세요.

:::caution
입력 비트레이트 상한은 스트림별 상한이 아니라 **조직에서 동시에 송출 중인 모든 스트림의 합계**에 적용됩니다.
:::

## 4. 송출을 시작하고 확인하기

1. OBS Studio에서 **방송 시작**을 누릅니다.
2. 대시보드에서 이 키에 입력 비트레이트가 표시되는지 확인합니다.
3. **시청 → WebRTC / HLS / MoQ (베타)**에서 영상과 소리를 확인합니다.
4. VRChat에서는 **다른 지역 및 프로토콜**의 RTSPT(PC) 또는 RTSP(Quest) 시청 URL을 사용합니다.

저지연을 우선하면 RTSP 또는 WebRTC (WHEP), 브라우저 호환성을 우선하면 HLS가 적합합니다. VRChat 플레이어별 설정은 [비디오 플레이어 설정/확인](/ko/services/streaming-service/nyan-streaming/video-player-settings/)을 확인하세요.

## 5. 송출 종료하기

OBS에서 방송을 종료하고 입력이 멈췄는지 확인하세요. 녹화를 켰다면 처리가 끝난 후 **녹화**를 엽니다.

## 브라우저만으로 송출하기

**방송하기 → 브라우저 송출**에서 마이크와 카메라 또는 화면 공유를 허용하고 WHIP로 송출하세요.

## 문제가 발생한 경우

송출이 시작되지 않거나 영상·음성이 나오지 않거나 제한 화면으로 전환되는 경우 [문제 해결](/ko/services/streaming-service/nyan-streaming/troubleshooting/)을 확인하세요.

## 관련 페이지

- [노드 선택 가이드](/ko/services/streaming-service/nyan-streaming/nodes/)
- [송출 방법(인제스트)](/ko/services/streaming-service/nyan-streaming/streaming-methods/)
- [시청 방법(재생)](/ko/services/streaming-service/nyan-streaming/viewing-methods/)
- [요금제·제한·정책](/ko/services/streaming-service/nyan-streaming/plans-and-limits/)
- [대시보드 사용법](/ko/services/streaming-service/nyan-streaming/dashboard/)
