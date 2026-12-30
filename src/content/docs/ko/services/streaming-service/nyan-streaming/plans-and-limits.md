---
title: "요금제·제한·정책"
description: "요금제의 개념, 송출·시청 관련 제한, 이용 정책 개요"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 7
---

:::note
**Nyan Streaming Japan에서는 방송 녹화와 파일 업로드 기능를 이용할 수 없습니다.** 이 페이지의 녹화 및 미디어 설명은 이를 지원하는 Nyan Streaming 기능에 관한 것입니다.
:::

# 요금제·제한·정책

## 요금제

요금, 키 수, 동시 시청자 수, 입력 비트레이트는 조직 단위입니다. 동시 방송의 시청자 수와 비트레이트를 합산합니다. 재스트리밍 대상은 키별 개수이며 보관 기간은 분석 데이터 기준입니다.

| 플랜 | 월 요금 JPY | 키 | 동시 시청 | kbps | 저장 공간 GB | 재스트리밍 대상 | 분석 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Free | 0 | 1 | 20 | 2,000 | 0 | 0 | 6 h |
| Standard | 660 | 3 | 100 | 4,000 | 10 | 1 | 30 d |
| Pro | 1,320 | 6 | 200 | 8,000 | 20 | 3 | 180 d |
| Enterprise | ※ | ※ | ※ | ※ | ※ | ※ | 365 d |

※ Enterprise 요금과 한도는 개별 계약에 따릅니다. h는 시간, d는 일입니다.

- [Nyan Streaming](https://nyst.live/pricing/)은 JPY, USD, EUR, KRW, TWD를 지원합니다. 확정된 조직 결제 통화는 변경할 수 없습니다. 녹화와 업로드가 저장 공간을 공유합니다.
- [Nyan Streaming Japan](https://jp.nyst.live/pricing/)의 요금표에는 Standard, Pro, Enterprise가 있으며 JPY만 지원합니다. 저장 공간 항목은 적용되지 않습니다.

### 플랜 및 추가 옵션

1. 소유자 또는 서브오너 권한으로 **설정 → 결제 → 플랜 및 추가 옵션**를 엽니다.
2. Standard·Pro에서는 **추가 비트레이트 (Standard 이상)** 수량을 선택합니다. 심사 없이 **500 kbps당 월 550 JPY**로 추가할 수 있습니다.
3. **변경 적용**을 누르고 금액을 확인한 뒤 결제합니다. 등록된 카드가 없으면 **카드 등록 후 계속**를 선택하세요. 결제 화면이 없거나 Enterprise를 이용 중이면 [문의](https://krnk.org/contact/)하세요.

### Nyan Streaming 통화별 월 요금

| 월 요금 | JPY | USD | EUR | KRW | TWD |
| --- | ---: | ---: | ---: | ---: | ---: |
| Standard | 660 | 4.50 | 4.00 | 6,500 | 150 |
| Pro | 1,320 | 9.00 | 8.00 | 13,000 | 300 |
| +500 kbps | 550 | 3.75 | 3.30 | 5,400 | 125 |
| Pro · 키 +1개 | 330 | 2.25 | 2.00 | 3,250 | 75 |
| Standard / Pro · +5 GB | 330 | 2.25 | 2.00 | 3,250 | 75 |
| +50 시청자 (Pro) | 550 | 3.75 | 3.30 | 5,400 | 125 |

## 송출·시청 관련 주요 제한

### 24시간 연속 방송

시간 제한이 있는 일반 노드에서 24시간 연속 방송하면 연결이 끊기고 **조직의 모든 키**가 3시간 동안 정지된 후 자동으로 해제됩니다.

18시간이 되면 사전 알림 대상이 됩니다. 알림을 받으면 종료 시각을 확인하고 방송을 종료한 뒤 3시간 이상 쉬고 재개하세요.

### 입력 비트레이트 초과

조직 합계가 상한을 넘은 상태에서 10분 연속 송출한 키가 대상입니다. 합계가 상한 이내가 될 때까지 대상 중 늦게 시작한 방송부터 끊고 해당 키를 1시간 정지합니다. 정지된 키마다 1건으로 계산하며 최근 30일간 3건에 이르면 조직 전체의 송출이 24시간 정지됩니다. 두 제한 모두 자동 해제됩니다.

### free.nyst.live

가입 없이 쓰는 무료 서버는 화면 공유를 고려해 입력 상한이 **3,000 kbps**입니다. 10분 연속 초과하면 해당 방송 이름이 1시간, 24시간 연속 송출하면 3시간 정지됩니다. 모두 자동 해제됩니다. 대시보드 Free 플랜의 상한은 **2,000 kbps**입니다.

## 제한 중 시청자에게 표시되는 화면

일반 노드에서는 제한 사유에 따른 경고가 표시될 수 있습니다. 해제 예정 시각은 키 목록에서 확인하세요.

### 24시간 이상 연속 송출

![24시간 이상 연속 송출 제한 화면(영어)](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-jp.png)

### 비트레이트 상한 초과

![입력 비트레이트 상한 초과 제한 화면(영어)](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-jp.png)

### 기타 이용약관 위반

![이용약관 위반 제한 화면(영어)](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-jp.png)

각 제한의 해결 절차는 [문제 해결](/ko/services/streaming-service/nyan-streaming/troubleshooting/)을 확인하세요.

## 이용 정책

### 이용약관

약관 위반 시 지정된 키, 조직의 모든 키 또는 해당 사용자가 소유한 조직의 모든 키가 정지될 수 있습니다. 자동으로 해제되지 않습니다. 알림의 조항을 확인하고 위반 사항을 시정한 뒤 [문의](https://krnk.org/contact/)하세요.

[Nyan Streaming](https://nyst.live/terms/) / [Nyan Streaming Japan](https://jp.nyst.live/terms/) · abuse@krnk.org

### 방송할 수 없는 콘텐츠

- 방송에 필요한 권리를 보유하지 않은 저작물
- 불법 콘텐츠
- 악의적인 콘텐츠

Nyan Streaming에서는 방송하는 본인이 필요한 권리를 보유한 경우에만 저작물을 방송할 수 있습니다. 자세한 내용은 각 서비스의 이용약관을 확인하세요.

### 악곡 이용 신청

서비스에 따라 대상 곡과 보고 방법이 다릅니다. [악곡 이용 신청](/ko/services/streaming-service/nyan-streaming/dashboard/music-reports/)을 확인하세요.

## 관련 페이지

- [노드 선택 가이드](/ko/services/streaming-service/nyan-streaming/nodes/)
- [시작 가이드](/ko/services/streaming-service/nyan-streaming/getting-started/)
- [기능 개요·지원 프로토콜](/ko/services/streaming-service/nyan-streaming/overview/)
- [송출 방법(인제스트)](/ko/services/streaming-service/nyan-streaming/streaming-methods/)
- [시청 방법(재생)](/ko/services/streaming-service/nyan-streaming/viewing-methods/)
- [대시보드 사용법](/ko/services/streaming-service/nyan-streaming/dashboard/)
- [문제 해결](/ko/services/streaming-service/nyan-streaming/troubleshooting/)
- [공개 API](/ko/services/streaming-service/nyan-streaming/api/)
