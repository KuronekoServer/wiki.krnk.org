---
title: "문제 해결"
description: "송출·재생 문제와 비트레이트·24시간·이용약관 위반 제한의 해결 방법"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 9
---

:::note
**Nyan Streaming Japan에서는 방송 녹화와 파일 업로드 기능를 이용할 수 없습니다.** 이 페이지의 녹화 및 미디어 설명은 이를 지원하는 Nyan Streaming 기능에 관한 것입니다.
:::

# 문제 해결

먼저 대시보드에서 스트림 키 목록과 키 상세를 열고 키 상태, 입력 비트레이트, 선택한 노드·리전, 제한 배너를 확인하세요.

## 증상별 확인 사항

| 증상                             | 먼저 확인할 내용                                                                                           |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 송출이 시작되지 않음             | RTMP URL과 송출용 시크릿, 노드 상태, 키의 제한 배너                                                        |
| 영상이 나오지 않음               | 비디오 코덱이 H.264 (AVC)인지 확인                                                                         |
| 소리가 나지 않음 | [오디오 형식](/ko/services/streaming-service/nyan-streaming/codecs/) 확인. WebRTC는 Opus, RTMP PCM 입력은 `pcm_s16le`, RTSP는 `pcm_s16be` |
| SRT 연결 실패 | Caller, UDP 9000, MPEG-TS 설정과 송출·시청 URL 구분 확인 |
| MoQ (베타) 재생 실패 | WebRTC 또는 HLS로 전환 |
| RTSP 송출을 시작할 수 없음       | 인터넷 제공업체가 포트 554 또는 RTSP 통신을 제한하는지 확인                                              |
| 브라우저에서 HLS가 재생되지 않음 | URL이 `.m3u8`인지, Safari 이외에서는 hls.js 호환 플레이어를 사용하는지 확인                                |
| VRChat에서 재생되지 않음         | AVPro 호환 플레이어인지, RTSP / RTSPT URL을 사용하는지, Stream Mode / Low Latency가 활성화되어 있는지 확인 |
| VRChat Public에서만 재생 불가    | [월드 허용 도메인](/ko/services/streaming-service/nyan-streaming/vrchat-world-domains/)과 `Allow Untrusted URLs` 확인 |
| 지연이 큼                        | 가능하면 HLS 대신 RTSP 또는 WebRTC (WHEP) 사용                                                             |
| 송출이 도중에 끊김               | 비트레이트, 24시간 연속 송출, 약관 위반에 관한 제한 배너와 알림 확인                                       |

## RTSP 송출만 시작되지 않는 경우

송출 URL과 포트 554 연결을 확인하세요. RTSP를 사용할 수 없다면 RTMP(AAC) 또는 WHIP(Opus)를 시도하세요.

## 제한 화면이 표시된 경우

비트레이트, 24시간 연속 송출, 이용약관 위반으로 송출이 정지되면 정상 송출 대신 사유별 경고 화면이 시청자에게 표시됩니다. 대시보드의 키 목록에는 사유가 표시되며 자동 제한에는 해제 예정 시각도 표시됩니다.

:::note
가입 없이 사용하는 `free.nyst.live`에서는 3,000 kbps를 10분 연속 초과하면 방송 이름이 1시간, 24시간 연속 방송하면 3시간 정지된 뒤 자동 해제됩니다. 아래는 조직 키 기준입니다.
:::

### 24시간 이상 연속 송출

제한이 있는 노드에서 24시간 연속 송출하면 조직의 모든 키가 3시간 정지된 후 자동 해제됩니다.

![24시간 이상 연속 송출 제한 화면(영어)](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-jp.png)

**해결 방법**

1. 대시보드에서 해제 예정 시각을 확인합니다.
2. 제한이 해제될 때까지는 송출을 재개할 수 없습니다.
3. 해제 후 새 세션으로 송출을 시작합니다.
4. 장시간 송출 조건은 서비스 대시보드 또는 [문의](https://krnk.org/contact/)를 통해 확인하세요.

### 입력 비트레이트 상한 초과

조직 합계가 상한을 넘은 동안 10분 연속 방송한 키 중 늦게 시작한 순서로 끊기고 각 키가 1시간 정지됩니다. 최근 30일간 3건이면 조직 전체가 24시간 정지됩니다. 모두 자동 해제됩니다.

![입력 비트레이트 상한 초과 제한 화면(영어)](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-jp.png)

**해결 방법**

1. 동시에 송출 중인 모든 인코더의 영상·음성 비트레이트를 합산합니다.
2. 각 송출의 비트레이트를 낮추거나 필요 없는 동시 송출을 종료해 조직 합계를 상한 이내로 맞춥니다.
3. 대시보드에서 정지 대상 키의 해제 예정 시각을 확인합니다.
4. 해제 후 다시 연결합니다. 필요하면 [비트레이트를 추가](/ko/services/streaming-service/nyan-streaming/plans-and-limits/)하세요.

### 기타 이용약관 위반

약관 위반 시 지정된 키, 조직의 모든 키 또는 해당 사용자가 소유한 조직의 모든 키가 정지될 수 있습니다. 자동으로 해제되지 않습니다. 알림의 조항을 확인하고 위반 사항을 시정한 뒤 [문의](https://krnk.org/contact/)하세요.

![이용약관 위반 제한 화면(영어)](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-jp.png)

[Nyan Streaming](https://nyst.live/terms/) / [Nyan Streaming Japan](https://jp.nyst.live/terms/)

## 기타 상한

### 동시 시청자 수

조직 전체의 동시 시청자 수가 요금제 상한에 도달하면 새로운 시청자 연결이 거부됩니다. 이미 시청 중인 연결은 유지됩니다. 자리를 확보하거나 요금제 / 시청자 애드온을 변경하세요.

### 스토리지 용량

조직의 스토리지 상한에 도달하면 녹화가 자동으로 중지됩니다. 송출 자체는 계속되며 중지 시점까지의 영상은 업로드됩니다. 불필요한 아카이브·미디어를 삭제하거나 용량을 추가하세요.

### 지역 제한

[지원 지역](/ko/services/streaming-service/nyan-streaming/nodes/)과 실제 시청 URL을 확인하세요. 일본 거점에서도 해외 시청이 가능한 경우가 있습니다.

## 문의 시 함께 전달할 정보

- 조직명과 스트림 키의 **표시 이름**(송출용 시크릿은 보내지 마세요)
- 발생 시각과 시간대
- 사용한 노드 / 리전과 프로토콜(RTMP / RTSP / HLS / WebRTC)
- 대시보드에 표시된 오류 또는 제한 사유
- OBS 통계나 로그를 첨부하는 경우 송출용 시크릿과 개인정보를 먼저 삭제한 자료

## 관련 페이지

- [노드 선택 가이드](/ko/services/streaming-service/nyan-streaming/nodes/)
- [시작 가이드](/ko/services/streaming-service/nyan-streaming/getting-started/)
- [지원 코덱 목록](/ko/services/streaming-service/nyan-streaming/codecs/)
- [요금제·제한·정책](/ko/services/streaming-service/nyan-streaming/plans-and-limits/)
- [대시보드 사용법](/ko/services/streaming-service/nyan-streaming/dashboard/)
