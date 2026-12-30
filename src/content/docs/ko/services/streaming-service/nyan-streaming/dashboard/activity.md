---
title: "활동"
description: "인증, 스트림 키, 청구, 팀 변경 감사 로그"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 5
---

**활동**는 조직 내 사용자 조작과 시스템 이벤트를 추적하는 감사 화면입니다.

![활동 요약, 로그 검색 및 내보내기 버튼](/images/nyan-streaming/dashboard/activity.png)

:::note
이 페이지의 화면은 일본어로 표시되어 있습니다.
:::

## 요약 카드

**지난 24시간**은 최근 활동의 총 건수입니다. 다른 카드는 불러온 로그에서 인증 실패, 키 생성 및 삭제, 멤버 초대 및 삭제를 각각 집계합니다.

## 기록되는 주요 이벤트

- 로그인 성공·실패, 로그아웃, 가입, KRNK ID 로그인·연동, 초기 설정 완료
- 스트림 키 생성, 갱신, 삭제, 재생성
- 채널 전환, 재스트리밍 대상 추가·삭제 및 녹화 지원 시 녹화 이름 변경·다운로드·삭제
- API 키 생성·폐기, 알림 테스트
- 요금제 업그레이드·다운그레이드
- 멤버 초대·삭제·역할 변경, 설정 변경

## 로그 조사

이벤트 설명을 검색합니다. 각 행에는 이벤트, 실행자, 시각, 수집된 경우 IP 주소가 표시됩니다. 행 메뉴에서 상세 정보를 열거나 검토 완료로 표시할 수 있습니다.

**모두 내보내기**를 누르면 불러온 로그를 CSV로 저장합니다. 선택한 행만 내보낼 수도 있습니다. 삭제 권한이 있으면 선택한 항목을 삭제할 수 있습니다.

:::caution
삭제한 감사 로그는 조사에 사용할 수 없습니다. 일반적인 운영에서는 먼저 내보내 보관한 뒤 삭제하세요.
:::

## 의심스러운 조작을 발견한 경우

1. 실행자, 시각, IP 주소, 대상을 기록합니다.
2. [분석](/ko/services/streaming-service/nyan-streaming/dashboard/analytics/)의 인증 로그와 시각을 대조합니다.
3. 키 유출이 의심되면 [스트림 키](/ko/services/streaming-service/nyan-streaming/dashboard/stream-keys/)를 재생성합니다.
4. [사용자](/ko/services/streaming-service/nyan-streaming/dashboard/users/)와 [설정](/ko/services/streaming-service/nyan-streaming/dashboard/settings/)에서 멤버와 보안을 점검합니다.

## 관련 페이지

- [분석](/ko/services/streaming-service/nyan-streaming/dashboard/analytics/)
- [사용자](/ko/services/streaming-service/nyan-streaming/dashboard/users/)
- [설정](/ko/services/streaming-service/nyan-streaming/dashboard/settings/)
