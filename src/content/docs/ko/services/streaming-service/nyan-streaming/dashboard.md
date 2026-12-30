---
title: "대시보드 사용법"
description: "Nyan Streaming 대시보드의 화면 구성과 목적별 조작 가이드"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 8
---

:::note
**Nyan Streaming Japan에서는 방송 녹화와 파일 업로드 기능를 이용할 수 없습니다.** 이 페이지의 녹화 및 미디어 설명은 이를 지원하는 Nyan Streaming 기능에 관한 것입니다.
:::

:::note
Nyan Streaming 무료 서버 `free.nyst.live`는 대시보드 가입 없이 이용할 수 있습니다. Nyan Streaming은 [dash.nyst.live](https://dash.nyst.live/), Nyan Streaming Japan은 [dash.jp.nyst.live](https://dash.jp.nyst.live/)를 사용합니다. 서비스와 계약에 맞는 송출·시청 URL을 확인하세요.
:::

처음에는 [시작 가이드](/ko/services/streaming-service/nyan-streaming/getting-started/)에 따라 약관에 동의하고 방송을 설정합니다.

:::note
설정과 이용 현황은 **조직(팀) 단위**로 관리됩니다. 로그인 후 화면 왼쪽 위에서 조작할 팀을 선택하세요.
:::

홈에서는 방송 수, 동시 시청자 수, 키 수, 서버 상태 및 최근 작업을 확인할 수 있습니다. 저장 공간 지원 시 사용량도 표시됩니다.

:::note
화면은 Enterprise 조직의 일본어 UI입니다. 한도와 저장 용량은 계약에 따라 다르며 서버 및 리전 수는 달라질 수 있습니다.
:::

**Nyan Streaming**

![방송 수, 저장 공간 사용량, 서버 상태와 최근 활동을 보여 주는 대시보드](/images/nyan-streaming/dashboard/overview.png)

**Nyan Streaming Japan**

![조직 메뉴에 악곡 이용 신청이 있는 Japan 대시보드](/images/nyan-streaming/dashboard/overview-japan.png)

## 목적별 가이드

| 하고 싶은 작업                          | 페이지                              |
| --------------------------------------- | ----------------------------------- |
| 송출 키와 송출·시청 URL 관리 | [스트림 키](/ko/services/streaming-service/nyan-streaming/dashboard/stream-keys/) |
| 방송 오디오 모니터링 및 조절 | [라이브 믹서](/ko/services/streaming-service/nyan-streaming/live-mixer/) |
| 클라우드 녹화 검색 및 저장 | [녹화](/ko/services/streaming-service/nyan-streaming/dashboard/archives/) |
| CDN으로 배포할 파일 관리 | [미디어](/ko/services/streaming-service/nyan-streaming/dashboard/media/) |
| 시청자 수와 송출 상태 확인 | [분석](/ko/services/streaming-service/nyan-streaming/dashboard/analytics/) |
| 인증·설정 변경 이력 조사 | [활동](/ko/services/streaming-service/nyan-streaming/dashboard/activity/) |
| 송출 노드 온라인 상태 확인 | [서버 가동 상황](/ko/services/streaming-service/nyan-streaming/dashboard/servers/) |
| Nyan Streaming Japan · JASRAC / NexTone 관리 악곡 보고 | [악곡 이용 신청](/ko/services/streaming-service/nyan-streaming/dashboard/music-reports/) |
| 멤버 초대와 권한 관리 | [사용자](/ko/services/streaming-service/nyan-streaming/dashboard/users/) |
| 조직·청구·알림·보안 설정 | [설정](/ko/services/streaming-service/nyan-streaming/dashboard/settings/) |

## 멀티뷰

![전체 재생 방식과 방송별 재생 방식 및 고정 버튼이 있는 멀티뷰](/images/nyan-streaming/dashboard/multiview.png)

1. 조직을 선택하고 **멀티뷰**를 열면 여러 키의 영상과 방송 상태를 한눈에 볼 수 있습니다.
2. **전체 재생 방식**에서 **자동**, WebRTC, MoQ (베타), HLS 중 선택하세요. 자동은 WebRTC → MoQ → HLS 순으로 가능한 방식을 시도하며 B 프레임이 있으면 WebRTC를 건너뜁니다.
3. 화면별 **재생 방식**을 바꾸거나 **전체 설정 따르기**로 되돌립니다. 음량과 음소거도 각각 조절합니다. 재생 한도나 대역폭이 부족하면 음소거를 해제하거나 **고정**한 영상이 우선됩니다.

## 알림

종 아이콘에서 전체 알림과 읽지 않은 알림을 전환하거나 모두 읽음으로 표시할 수 있습니다. 수신 채널은 **설정 → 알림**에서 선택합니다.

## 관련 페이지

- [시작 가이드](/ko/services/streaming-service/nyan-streaming/getting-started/)
- [송출 방법](/ko/services/streaming-service/nyan-streaming/streaming-methods/)
- [요금제·제한·정책](/ko/services/streaming-service/nyan-streaming/plans-and-limits/)
- [문제 해결](/ko/services/streaming-service/nyan-streaming/troubleshooting/)
