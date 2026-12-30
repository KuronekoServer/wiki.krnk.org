---
title: "공개 API"
description: "Nyan Streaming의 공개 API(서버 가동 상황·송출 상태·시청자 수 조회) 사양과 사용법"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 10
---

# 공개 API

Nyan Streaming은 **서버의 가동 상태**나 **조직의 송출 상태·시청자 수**를 조회할 수 있는 읽기 전용 공개 API를 제공합니다. 자작 사이트에 라이브 표시, 시청자 수의 외부 집계, 모니터링 도구와의 연동 등에 이용하실 수 있습니다.

- Nyan Streaming: `https://api.nyst.live/api/v1`
- Nyan Streaming Japan: `https://api.jp.nyst.live/api/v1`

아래 경로를 기본 URL 뒤에 붙입니다. 모두 읽기 전용 GET 요청입니다.

## 인증

`/status`와 `/viewers/{streamkey}`에는 해당 서비스의 **설정 → API 키**에서 발급한 키를 사용합니다.

```
Authorization: Bearer <YOUR_API_KEY>
```

- API 키는 `nyst_live_`로 시작하는 문자열입니다.
- 발급 시에만 키가 표시됩니다. **그 자리에서 복사**해 주세요(다시 표시되지 않습니다).
- 키에는 선택 사항으로 **유효 기간**을 설정할 수 있습니다. 불필요해진 키는 대시보드에서 **실효**할 수 있습니다.
- GET `/health` · `/openapi.json` · `/servers/map.svg` — 인증 불필요

:::caution
API 키는 기밀 정보입니다. 공개 리포지토리나 클라이언트 사이드 코드에 직접 삽입하지 마세요. 유출된 경우에는 대시보드에서 실효하고 새 키를 발급해 주세요.
:::

## 레이트 제한

`/status`와 `/viewers/{streamkey}`는 조직 내 모든 API 키가 기본 **시간당 100회**를 공유합니다. 매시 정각에 초기화됩니다. 성공 응답의 헤더를 저장하세요.

- `X-RateLimit-Limit` — 상한
- `X-RateLimit-Remaining` — 남은 횟수
- `X-RateLimit-Reset` — 다음 초기화 시각(Unix 초)

429 응답에 `Retry-After`가 없을 수 있습니다. 다음 초기화까지 기다리세요.

## OpenAPI 사양

기계 판독이 가능한 **OpenAPI 3.1** 사양을 배포하고 있습니다. Swagger / Postman 등에 읽어들일 수 있습니다.

```
https://api.nyst.live/api/v1/openapi.json
```

## 응답 형식

`/openapi.json`은 명세를, `/servers/map.svg`는 리전 지도(`image/svg+xml`)를 직접 반환합니다. 나머지 JSON 응답 예시입니다.

```json
{"success":true,"data":{"all_servers_online":false,"online_servers":0,"offline_servers":0,"total_servers":0,"servers":[]},"request_id":"…"}
```

```json
{"success":false,"error":{"code":"UNAUTHORIZED","message":"Invalid API key"},"request_id":"…"}
```

## 엔드포인트

### GET /health — 서버 가동 상황(인증 불필요)

모든 송출 노드의 온라인 상태를 반환합니다.

```bash
curl https://api.nyst.live/api/v1/health
```

`servers[]`의 각 항목에는 `id`, `label`, `region`, `status`, `last_heartbeat`, `online`이 포함됩니다.

### GET /status — 조직의 모든 스트림 시청자 수(API 키 필요)

API 키가 속한 조직의 모든 스트림 키와 현재 시청자 수를 반환합니다.

```bash
curl https://api.nyst.live/api/v1/status \
  -H "Authorization: Bearer $NYST_API_KEY"
```

- `data`: `organization_id`, `total_streams`, `total_viewers`, `moq_viewers`, `streams[]`
- `streams[]`: `stream_key_id`, `stream_id`, `name`, `status`, `viewer_count`, `moq_viewers`

`status`는 키 상태입니다. `total_streams`에는 방송 중이 아닌 키도 포함됩니다. `moq_viewers`는 전체 시청자 수에 포함됩니다.

### GET `/viewers/{streamkey}`

같은 조직의 `stream_id` 또는 `stream_key_id`를 지정합니다. URL에 송출 비밀 키를 넣지 마세요.

```bash
curl https://api.nyst.live/api/v1/viewers/STREAM_ID \
  -H "Authorization: Bearer $NYST_API_KEY"
```

- `data`: `organization_id`, `stream`, `viewer_count`, `moq_viewers`, `node_viewers[]`, `total_node_viewers`
- `stream`: `stream_key_id`, `stream_id`, `name`, `status`
- `node_viewers[]`: `node_id`, `node_label`, `region`, `viewer_count`, `moq_viewers`

### GET `/public/playback/{org_slug}/{view_key}`

채널은 `/public/playback/{org_slug}`를 사용합니다. 재생 정보 조회는 인증이 필요 없으며 OpenAPI의 통계 API와 별도로 제한됩니다. 초과 시 429, 재생 주소가 없으면 503 `PLAYBACK_UNAVAILABLE`을 반환합니다.

- `data`: `schema`, `source`, `source_epoch`, `b_frames`, `webrtc_eligible`, `video_codec`, `audio_codec`, `estimated_kbps`, `whep_url`, `hls_url`, `monitor_required_v1`, `moq`

## 주요 에러

| HTTP | code                  | 내용                                      |
| ---- | --------------------- | ----------------------------------------- |
| 401 | `UNAUTHORIZED` | 키 누락, 무효, 폐기 또는 만료 |
| 403 | `FORBIDDEN` | 조직 이용 정지 |
| 404  | `NOT_FOUND`           | 지정한 스트림이 조직 내에서 발견되지 않음 |
| 429 | `RATE_LIMITED` | 요청 한도 초과 |

## 관련 페이지

- [대시보드 사용법](/ko/services/streaming-service/nyan-streaming/dashboard/)
- [기능 개요·지원 프로토콜](/ko/services/streaming-service/nyan-streaming/overview/)
