---
title: "스트림 키와 채널 송출"
description: "스트림 키 생성, 접속 URL, 녹화·재송출·음향 효과, 채널 송출 조작"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 1
---

:::note
**Nyan Streaming Japan에서는 방송 녹화와 파일 업로드 기능를 이용할 수 없습니다.** 이 페이지의 녹화 및 미디어 설명은 이를 지원하는 Nyan Streaming 기능에 관한 것입니다.
:::

**스트림 키**에서 송출 인증 정보를 생성·교체·삭제하고 시청자에게 제공할 URL을 확인합니다.

![스트림 키 목록과 채널 송출 소스 선택란](/images/nyan-streaming/dashboard/stream-keys.png)

:::note
이 페이지의 화면은 일본어로 표시되어 있습니다.
:::

## 키 생성

1. 소유자 또는 서브오너 권한으로 **스트림 키 → 새 키**를 선택합니다.
2. **설명**에 알아보기 쉬운 이름을 입력합니다. 플랜은 조직 단위입니다.
3. 필요하면 **연결 설정 (선택 사항)**에서 시청 키, 노드, 리전을 지정한 뒤 **생성**을 누릅니다.
4. 키를 열고 **방송하기 → OBS**를 선택합니다.

**방송 준비**에서 OBS용 **서버 URL**과 스트림 키를 따로 복사하세요. 시청 URL은 RTSPT가 우선이며 사용할 수 없으면 HLS나 WebRTC가 표시됩니다.

![키 상세 화면의 방송 준비와 방송하기 탭의 OBS 설정](/images/nyan-streaming/dashboard/stream-key-detail.png)

시청 키를 비워 두면 무작위로 생성됩니다. 직접 지정할 때는 영숫자, 하이픈(`-`), 언더스코어(`_`)를 사용합니다. 인입용 시크릿은 항상 무작위로 생성됩니다.

서비스와 접속 주소는 [서비스와 노드 선택](/ko/services/streaming-service/nyan-streaming/nodes/)을 확인하세요.

:::caution
송출 비밀 키가 유출되면 **재생성**을 선택하고 송출 프로그램의 키를 바꿉니다. RTSP·SRT 송출 URL도 다시 복사하세요.
:::

## 송출·시청 주소

**방송 준비 → 다른 지역 및 프로토콜**을 누르면 **방송하기 → OBS**의 **방송 서버**로 이동합니다. 노드와 사용 가능한 지역을 고른 다음 송출 방식을 선택하세요. 송출과 시청의 호스트 이름이 다를 수 있으므로 URL을 각각 복사하세요.

| 용도 | 표시되는 정보                                                        |
| ---- | -------------------------------------------------------------------- |
| [방송하기](/ko/services/streaming-service/nyan-streaming/streaming-methods/) | RTMP / RTSP / SRT / WHIP |
| [시청 URL](/ko/services/streaming-service/nyan-streaming/viewing-methods/) | HLS / WebRTC (WHEP) / RTSP / RTSPT / RTMP / SRT |
| **현재 적용 한도** | 조직 전체 동시 시청자 수와 입력 비트레이트, 키별 재스트리밍 대상 수 및 저장 공간 할당량 |

대시보드에서 노드를 선택해도 그 노드로 고정되는 것은 아닙니다. OBS나 플레이어에 입력한 URL이 실제 접속 대상을 결정합니다.

![방송 서버의 프로토콜 선택, 시청 URL 및 현재 적용 한도](/images/nyan-streaming/dashboard/stream-key-addresses.png)

일반 서비스의 화면 예시에서 OBS 송출 주소는 `rtmp://ingress.nyst.live/live`이고 시청 호스트는 `stream.nyst.live`입니다. 사용할 수 있는 방식만 표시됩니다.

화면은 Enterprise 조직의 예시입니다. 소속 조직의 **현재 적용 한도**를 확인하세요.

## 키 상세 탭

| 탭                | 내용                                         |
| ----------------- | -------------------------------------------- |
| **방송하기** | OBS / 브라우저 송출 (WHIP) |
| **시청** | WebRTC (WHEP) / HLS / MoQ (베타) |
| **통계** | 키 전체 및 노드별 시청자 수와 비트레이트 |
| **녹화** | Nyan Streaming · [녹화](/ko/services/streaming-service/nyan-streaming/dashboard/archives/) |
| **고급 설정** | 재스트리밍 / 오디오 효과 / HLS 설정(승인 후) |

![시청 탭의 WebRTC, HLS, MoQ(베타) 재생 방식 선택](/images/nyan-streaming/dashboard/stream-key-watch.png)

### 고급 설정 → 재스트리밍

**대상 추가**에서 외부 RTMP 대상 이름과 URL을 등록하고 **전송 설정**을 켜세요. 이 키로 방송하면 활성화된 대상으로 자동 전송됩니다.

![재스트리밍 대상 추가 버튼과 전송 설정 스위치](/images/nyan-streaming/dashboard/stream-key-restream.png)

### 고급 설정 → 오디오 효과

EQ, 리버브, 자동 음량, 컴프레서, 리미터, 업믹스를 조절합니다. 방송 중 조작은 [라이브 믹서](/ko/services/streaming-service/nyan-streaming/live-mixer/)를 참고하세요.

**내 프리셋**에서 현재 설정에 이름을 붙여 저장하고 나중에 불러올 수 있습니다.

![오디오 효과의 내 프리셋, 프리앰프 및 이퀄라이저](/images/nyan-streaming/dashboard/stream-key-audio.png)

### HLS 설정

유료 플랜의 소유자 또는 서브오너가 **설정 → 일반 → HLS 설정 이용 신청**에서 신청합니다. 승인되면 **고급 설정 → HLS 설정**이 표시됩니다. 세그먼트 길이, 목록의 세그먼트 수와 재생 시작 위치를 설정하세요. 빈칸에는 기본값이 적용되며 다음 HLS 방송부터 반영됩니다.

## 프로그램 송출 (채널)

Pro·Enterprise에서 채널이 활성화되면 조직 공통 URL을 유지한 채 송출 키를 바꿀 수 있습니다. 저장 용량이 명시적으로 0으로 설정된 조직에서는 사용할 수 없습니다.

- 키를 선택하거나 **송출 중지**를 선택합니다.
- 새 영상의 키프레임에서 전환됩니다.
- 전환 전후에 동일한 해상도, 프레임레이트, 코덱, 오디오 설정을 사용하세요.

## 키가 일시 정지된 경우

목록에서 원인을 확인하세요. 자동 해제되는 경우 해제 시각이 표시됩니다. [문제 해결](/ko/services/streaming-service/nyan-streaming/troubleshooting/)

## 관련 페이지

- [송출 방법](/ko/services/streaming-service/nyan-streaming/streaming-methods/)
- [시청 방법](/ko/services/streaming-service/nyan-streaming/viewing-methods/)
- [지원 코덱](/ko/services/streaming-service/nyan-streaming/codecs/)
- [요금제·제한](/ko/services/streaming-service/nyan-streaming/plans-and-limits/)
