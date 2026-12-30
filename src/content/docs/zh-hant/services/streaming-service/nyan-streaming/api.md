---
title: "公開 API"
description: "Nyan Streaming 公開 API（獲取伺服器狀態、直播狀態和觀眾人數）的規範與使用方法"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 10
---

# 公開 API

Nyan Streaming 提供唯讀公開 API，可獲取**伺服器狀態**以及**組織的直播狀態和觀眾人數**。可用於在自建網站顯示直播、在外部統計觀眾人數，以及與監控工具整合。

- Nyan Streaming: `https://api.nyst.live/api/v1`
- Nyan Streaming Japan: `https://api.jp.nyst.live/api/v1`

將以下路徑接到基底 URL 後。所有請求均為唯讀 GET。

## 身份驗證

`/status` 和 `/viewers/{streamkey}` 使用相應服務的 **設定 → API 金鑰** 頁面核發的 API 金鑰。

```
Authorization: Bearer <YOUR_API_KEY>
```

- API 金鑰是以 `nyst_live_` 開頭的字串。
- 金鑰僅在建立時顯示，請**立即複製**（不會再次顯示）。
- 可為金鑰設定可選的**有效期**。不再需要的金鑰可從控制台**撤銷**。
- GET `/health` · `/openapi.json` · `/servers/map.svg` — 無須驗證

:::caution
API 金鑰屬於機密資訊。請勿直接嵌入公開儲存庫或用戶端程式碼。發生洩漏時，請從控制台撤銷並建立新金鑰。
:::

## 速率限制

`/status` 和 `/viewers/{streamkey}` 預設由組織內所有 API 金鑰共用**每小時 100 次**的配額，每逢整點重設。請儲存成功回應的以下標頭。

- `X-RateLimit-Limit` — 上限
- `X-RateLimit-Remaining` — 剩餘次數
- `X-RateLimit-Reset` — 下次重設時間（Unix 秒）

429 回應可能沒有 `Retry-After`。請等到下次重設。

## OpenAPI 規範

提供機器可讀的 **OpenAPI 3.1** 規範，可匯入 Swagger / Postman 等工具。

```
https://api.nyst.live/api/v1/openapi.json
```

## 回應格式

`/openapi.json` 直接回傳規格，`/servers/map.svg` 直接回傳區域地圖（`image/svg+xml`）。其他 JSON 回應範例如下。

```json
{"success":true,"data":{"all_servers_online":false,"online_servers":0,"offline_servers":0,"total_servers":0,"servers":[]},"request_id":"…"}
```

```json
{"success":false,"error":{"code":"UNAUTHORIZED","message":"Invalid API key"},"request_id":"…"}
```

## 端點

### GET /health — 伺服器狀態（無需身份驗證）

返回所有直播節點的在線狀態。

```bash
curl https://api.nyst.live/api/v1/health
```

`servers[]` 每項包含 `id`、`label`、`region`、`status`、`last_heartbeat` 和 `online`。

### GET /status — 組織全部流的觀眾人數（需要 API 金鑰）

返回 API 金鑰所屬組織的所有推流金鑰及當前觀眾人數。

```bash
curl https://api.nyst.live/api/v1/status \
  -H "Authorization: Bearer $NYST_API_KEY"
```

- `data`: `organization_id`, `total_streams`, `total_viewers`, `moq_viewers`, `streams[]`
- `streams[]`: `stream_key_id`, `stream_id`, `name`, `status`, `viewer_count`, `moq_viewers`

`status` 是金鑰狀態。`total_streams` 包含未開播的金鑰。`moq_viewers` 已計入觀看人數。

### GET `/viewers/{streamkey}`

使用同一組織的 `stream_id` 或 `stream_key_id`。請勿將推流金鑰放入 URL。

```bash
curl https://api.nyst.live/api/v1/viewers/STREAM_ID \
  -H "Authorization: Bearer $NYST_API_KEY"
```

- `data`: `organization_id`, `stream`, `viewer_count`, `moq_viewers`, `node_viewers[]`, `total_node_viewers`
- `stream`: `stream_key_id`, `stream_id`, `name`, `status`
- `node_viewers[]`: `node_id`, `node_label`, `region`, `viewer_count`, `moq_viewers`

### GET `/public/playback/{org_slug}/{view_key}`

頻道使用 `/public/playback/{org_slug}`。播放資訊查詢無須驗證，限額與 OpenAPI 中的統計介面分開。超限回傳 429，無播放位址時回傳 503 `PLAYBACK_UNAVAILABLE`。

- `data`: `schema`, `source`, `source_epoch`, `b_frames`, `webrtc_eligible`, `video_codec`, `audio_codec`, `estimated_kbps`, `whep_url`, `hls_url`, `monitor_required_v1`, `moq`

## 常見錯誤

| HTTP | code | 含義 |
| --- | --- | --- |
| 401 | `UNAUTHORIZED` | 金鑰缺失、無效、已撤銷或過期 |
| 403 | `FORBIDDEN` | 組織已停用 |
| 404 | `NOT_FOUND` | 組織內找不到指定流 |
| 429 | `RATE_LIMITED` | 請求次數超限 |

## 相關頁面

- [控制台使用指南](/zh-hant/services/streaming-service/nyan-streaming/dashboard/)
- [功能概述與支援的協議](/zh-hant/services/streaming-service/nyan-streaming/overview/)
