---
title: "公开 API"
description: "Nyan Streaming 公开 API（获取服务器状态、直播状态和观众人数）的规范与使用方法"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 10
---

# 公开 API

Nyan Streaming 提供只读公开 API，可获取**服务器状态**以及**组织的直播状态和观众人数**。可用于在自建网站显示直播、在外部统计观众人数，以及与监控工具集成。

- Nyan Streaming: `https://api.nyst.live/api/v1`
- Nyan Streaming Japan: `https://api.jp.nyst.live/api/v1`

将以下路径接到基础 URL 后。所有请求均为只读 GET。

## 身份验证

`/status` 和 `/viewers/{streamkey}` 使用相应服务的 **设置 → API关键** 页面签发的 API 密钥。

```
Authorization: Bearer <YOUR_API_KEY>
```

- API 密钥是以 `nyst_live_` 开头的字符串。
- 密钥仅在创建时显示，请**立即复制**（不会再次显示）。
- 可为密钥设置可选的**有效期**。不再需要的密钥可从控制台**撤销**。
- GET `/health` · `/openapi.json` · `/servers/map.svg` — 无需认证

:::caution
API 密钥属于机密信息。请勿直接嵌入公开仓库或客户端代码。发生泄露时，请从控制台撤销并创建新密钥。
:::

## 速率限制

`/status` 和 `/viewers/{streamkey}` 默认由组织内所有 API 密钥共享**每小时 100 次**的配额，每逢整点重置。请保存成功响应的以下标头。

- `X-RateLimit-Limit` — 上限
- `X-RateLimit-Remaining` — 剩余次数
- `X-RateLimit-Reset` — 下次重置时间（Unix 秒）

429 响应可能没有 `Retry-After`。请等到下次重置。

## OpenAPI 规范

提供机器可读的 **OpenAPI 3.1** 规范，可导入 Swagger / Postman 等工具。

```
https://api.nyst.live/api/v1/openapi.json
```

## 响应格式

`/openapi.json` 直接返回规范，`/servers/map.svg` 直接返回区域地图（`image/svg+xml`）。其他 JSON 响应示例如下。

```json
{"success":true,"data":{"all_servers_online":false,"online_servers":0,"offline_servers":0,"total_servers":0,"servers":[]},"request_id":"…"}
```

```json
{"success":false,"error":{"code":"UNAUTHORIZED","message":"Invalid API key"},"request_id":"…"}
```

## 端点

### GET /health — 服务器状态（无需身份验证）

返回所有直播节点的在线状态。

```bash
curl https://api.nyst.live/api/v1/health
```

`servers[]` 每项包含 `id`、`label`、`region`、`status`、`last_heartbeat` 和 `online`。

### GET /status — 组织全部流的观众人数（需要 API 密钥）

返回 API 密钥所属组织的所有推流密钥及当前观众人数。

```bash
curl https://api.nyst.live/api/v1/status \
  -H "Authorization: Bearer $NYST_API_KEY"
```

- `data`: `organization_id`, `total_streams`, `total_viewers`, `moq_viewers`, `streams[]`
- `streams[]`: `stream_key_id`, `stream_id`, `name`, `status`, `viewer_count`, `moq_viewers`

`status` 是密钥状态。`total_streams` 包含未开播的密钥。`moq_viewers` 已计入观看人数。

### GET `/viewers/{streamkey}`

使用同一组织的 `stream_id` 或 `stream_key_id`。请勿将推流密钥放入 URL。

```bash
curl https://api.nyst.live/api/v1/viewers/STREAM_ID \
  -H "Authorization: Bearer $NYST_API_KEY"
```

- `data`: `organization_id`, `stream`, `viewer_count`, `moq_viewers`, `node_viewers[]`, `total_node_viewers`
- `stream`: `stream_key_id`, `stream_id`, `name`, `status`
- `node_viewers[]`: `node_id`, `node_label`, `region`, `viewer_count`, `moq_viewers`

### GET `/public/playback/{org_slug}/{view_key}`

频道使用 `/public/playback/{org_slug}`。播放信息查询无需认证，限额与 OpenAPI 中的统计接口分开。超限返回 429，无播放地址时返回 503 `PLAYBACK_UNAVAILABLE`。

- `data`: `schema`, `source`, `source_epoch`, `b_frames`, `webrtc_eligible`, `video_codec`, `audio_codec`, `estimated_kbps`, `whep_url`, `hls_url`, `monitor_required_v1`, `moq`

## 常见错误

| HTTP | code | 含义 |
| --- | --- | --- |
| 401 | `UNAUTHORIZED` | 密钥缺失、无效、已撤销或过期 |
| 403 | `FORBIDDEN` | 组织已停用 |
| 404 | `NOT_FOUND` | 组织内找不到指定流 |
| 429 | `RATE_LIMITED` | 请求次数超限 |

## 相关页面

- [控制台使用指南](/zh-hans/services/streaming-service/nyan-streaming/dashboard/)
- [功能概述与支持的协议](/zh-hans/services/streaming-service/nyan-streaming/overview/)
