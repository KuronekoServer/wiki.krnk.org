---
title: "녹화"
description: "클라우드 녹화 검색, 재생, 공유, 다운로드, 이름 변경, 삭제"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 2
---

:::note
**Nyan Streaming Japan에서는 방송 녹화와 파일 업로드 기능를 이용할 수 없습니다.** 이 페이지의 녹화 및 미디어 설명은 이를 지원하는 Nyan Streaming 기능에 관한 것입니다.
:::

**녹화**에서 조직의 녹화를 검색하고 재생할 수 있습니다.

![녹화 수, 총 시간, 평균 시간과 녹화 검색란](/images/nyan-streaming/dashboard/archives.png)

:::note
이 페이지의 화면은 일본어로 표시되어 있습니다.
:::

## 녹화를 지원하는 노드

:::note
Nyan Streaming Standard, Pro 또는 녹화가 포함된 Enterprise 계약에서 녹화를 지원하는 노드와 여유 공간이 필요합니다.
:::

## 녹화 만들기

1. **스트림 키**에서 대상 키를 엽니다.
2. **녹화 → 녹화: 사용**
3. 송출을 시작합니다.
4. 방송 종료 후 처리가 끝나면 **녹화**에서 확인합니다.

녹화와 [미디어](/ko/services/streaming-service/nyan-streaming/dashboard/media/)는 조직의 [저장 공간](/ko/services/streaming-service/nyan-streaming/plans-and-limits/)을 공유합니다.

## 요약 카드

| 항목                  | 의미                                  |
| --------------------- | ------------------------------------- |
| **전체 녹화 수** | 녹화된 세션 수 |
| **총 지속 시간**           | 모든 녹화 시간의 합계                 |
| **평균 지속 시간**         | 세션당 평균 녹화 시간             |

**전체 / 최근 7일 / 최근 30일 / 최근 90일**로 기간을 필터링하거나 녹화 제목이나 스트림 키 이름으로 검색할 수 있습니다.

## 녹화 조작

각 행의 메뉴에서 새 탭으로 보기, 다운로드, 직접 링크 복사, 이름 변경, 삭제를 실행합니다. 여러 행을 선택하면 일괄 다운로드 또는 삭제할 수 있고, **모두 내보내기**로 선택한 기간의 녹화 목록을 JSON으로 저장합니다.

이름 변경은 목록·시청 페이지의 표시명과 다운로드 파일명에 반영되지만 직접 링크 URL은 바뀌지 않습니다.

:::caution
삭제한 녹화는 복원할 수 없습니다. 필요한 녹화를 먼저 다운로드하고 제목과 시작 시각을 확인한 뒤 삭제하세요.
:::

## 녹화가 표시되지 않을 때

- 송출 전에 스트림 키에서 녹화를 활성화했는지 확인합니다.
- 녹화 지원 노드인지 확인하고 처리가 끝날 때까지 기다리세요. **중간에 중지된 녹화** 표시가 있으면 중지 사유와 재생 가능한 구간을 확인하세요.
- [미디어](/ko/services/streaming-service/nyan-streaming/dashboard/media/)에서 조직 스토리지 한도 도달 여부를 확인합니다.
- 왼쪽 위 팀 선택기에서 올바른 팀을 선택했는지 확인합니다.

## 관련 페이지

- [스트림 키](/ko/services/streaming-service/nyan-streaming/dashboard/stream-keys/)
- [미디어](/ko/services/streaming-service/nyan-streaming/dashboard/media/)
- [요금제·제한·정책](/ko/services/streaming-service/nyan-streaming/plans-and-limits/)
