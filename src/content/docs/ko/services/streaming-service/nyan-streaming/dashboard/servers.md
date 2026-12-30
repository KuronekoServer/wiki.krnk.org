---
title: "서버 가동 상황"
description: "리전·송출 노드별 온라인 상태 확인"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 6
---

**서버 가동 상황**에서 각 노드의 **점검 중** 표시를 확인하세요. 온라인 노드가 하나라도 있으면 리전은 온라인입니다. 온라인 노드가 없고 점검 중인 노드가 있으면 리전도 **점검 중**으로 표시됩니다.

![리전별 서버 상태 카드와 새로 고침 버튼](/images/nyan-streaming/dashboard/servers.png)

:::note
이 페이지의 화면은 일본어로 표시되어 있습니다.
:::

## 화면 읽는 법

상단에 가동 수, 전체 노드 수, 리전 수, 마지막 갱신 시각이 표시됩니다. 비공개 노드는 합계에 포함되지만 개별 목록에는 나오지 않습니다.

**새로고침**으로 최신 상태를 다시 가져옵니다. 상태 API에 연결할 수 없거나 등록 서버가 없으면 해당 메시지가 표시됩니다.

## 노드 선택 방법

키 상세 화면의 **방송 준비**에서 서버 URL과 스트림 키를 확인하세요. 다른 접속 주소는 **다른 지역 및 프로토콜**에서 확인합니다. [서비스와 노드 선택](/ko/services/streaming-service/nyan-streaming/nodes/)

## 송출 전·장애 시 확인

1. 사용할 리전이 온라인인지 확인합니다.
2. 오프라인이면 새로고침하고 [KuronekoServer Status](https://status.krnk.org/)도 확인합니다.
3. 다른 리전을 사용할 수 있으면 해당 리전의 송출 URL을 OBS 등에 입력합니다.
4. 송출 시작 후 [분석](/ko/services/streaming-service/nyan-streaming/dashboard/analytics/)에서 인제스트가 들어오는지 확인합니다.

:::note
대시보드에서 노드를 보거나 선택하는 것만으로 연결 대상이 고정되지는 않습니다. 실제 대상은 송출 프로그램에 입력한 URL로 결정됩니다.
:::

## 관련 페이지

- [노드 선택 가이드](/ko/services/streaming-service/nyan-streaming/nodes/)
- [송출 방법](/ko/services/streaming-service/nyan-streaming/streaming-methods/)
- [분석](/ko/services/streaming-service/nyan-streaming/dashboard/analytics/)
- [문제 해결](/ko/services/streaming-service/nyan-streaming/troubleshooting/)
