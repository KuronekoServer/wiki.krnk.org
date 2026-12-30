---
title: "Public API"
description: "The specification and usage of Nyan Streaming's public API (retrieving server status, streaming status, and viewer counts)"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 10
---

# Public API

Nyan Streaming provides a read-only public API for retrieving **server status** and an **organization's streaming status and viewer counts**. You can use it for live displays on your own site, external aggregation of viewer counts, integration with monitoring tools, and more.

- Nyan Streaming: `https://api.nyst.live/api/v1`
- Nyan Streaming Japan: `https://api.jp.nyst.live/api/v1`

Append the paths below to the base URL. All requests are read-only GETs.

## Authentication

For `/status` and `/viewers/{streamkey}`, create a key in **Settings → API Keys** for the relevant service.

```
Authorization: Bearer <YOUR_API_KEY>
```

- API keys are strings that begin with `nyst_live_`.
- The key is only shown when it is issued. **Copy it on the spot** (it will not be shown again).
- You can optionally set an **expiration** on a key. You can **revoke** keys you no longer need from the dashboard.
- GET `/health` · `/openapi.json` · `/servers/map.svg` — no authentication

:::caution
API keys are confidential. Do not embed them directly in public repositories or client-side code. If one leaks, revoke it from the dashboard and issue a new key.
:::

## Rate Limits

`/status` and `/viewers/{streamkey}` share a default quota of **100 requests per hour** across all API keys in the organization. It resets at the top of each hour. Save these headers from successful responses.

- `X-RateLimit-Limit` — quota
- `X-RateLimit-Remaining` — requests left
- `X-RateLimit-Reset` — next reset (Unix seconds)

A 429 may lack `Retry-After`. Wait until the next reset.

## OpenAPI Specification

We distribute a machine-readable **OpenAPI 3.1** specification. You can load it into Swagger, Postman, and similar tools.

```
https://api.nyst.live/api/v1/openapi.json
```

## Response Format

`/openapi.json` returns the specification directly and `/servers/map.svg` returns the region map (`image/svg+xml`). Other JSON responses follow these examples.

```json
{"success":true,"data":{"all_servers_online":false,"online_servers":0,"offline_servers":0,"total_servers":0,"servers":[]},"request_id":"…"}
```

```json
{"success":false,"error":{"code":"UNAUTHORIZED","message":"Invalid API key"},"request_id":"…"}
```

## Endpoints

### GET /health — Server Status (No Authentication Required)

Returns the online status of all delivery nodes.

```bash
curl https://api.nyst.live/api/v1/health
```

Each `servers[]` entry contains `id`, `label`, `region`, `status`, `last_heartbeat` and `online`.

### GET /status — Viewer Counts Across All of an Organization's Streams (API Key Required)

Returns all stream keys and their current viewer counts for the organization the API key belongs to.

```bash
curl https://api.nyst.live/api/v1/status \
  -H "Authorization: Bearer $NYST_API_KEY"
```

- `data`: `organization_id`, `total_streams`, `total_viewers`, `moq_viewers`, `streams[]`
- `streams[]`: `stream_key_id`, `stream_id`, `name`, `status`, `viewer_count`, `moq_viewers`

`status` describes the key. `total_streams` includes keys that are not live. `moq_viewers` is included in viewer totals.

### GET `/viewers/{streamkey}`

Use `stream_id` or `stream_key_id` from the same organization. Never put the ingest secret in the URL.

```bash
curl https://api.nyst.live/api/v1/viewers/STREAM_ID \
  -H "Authorization: Bearer $NYST_API_KEY"
```

- `data`: `organization_id`, `stream`, `viewer_count`, `moq_viewers`, `node_viewers[]`, `total_node_viewers`
- `stream`: `stream_key_id`, `stream_id`, `name`, `status`
- `node_viewers[]`: `node_id`, `node_label`, `region`, `viewer_count`, `moq_viewers`

### GET `/public/playback/{org_slug}/{view_key}`

Use `/public/playback/{org_slug}` for a channel. Playback discovery needs no API key and has a separate rate limit from the statistics API in OpenAPI. It can return 429 or, when no endpoint is available, 503 `PLAYBACK_UNAVAILABLE`.

- `data`: `schema`, `source`, `source_epoch`, `b_frames`, `webrtc_eligible`, `video_codec`, `audio_codec`, `estimated_kbps`, `whep_url`, `hls_url`, `monitor_required_v1`, `moq`

## Main Errors

| HTTP | code                  | Meaning                                                |
| ---- | --------------------- | ------------------------------------------------------ |
| 401 | `UNAUTHORIZED` | Missing, invalid, revoked or expired key |
| 403 | `FORBIDDEN` | Organization suspended |
| 404  | `NOT_FOUND`           | The specified stream was not found in the organization |
| 429 | `RATE_LIMITED` | Request quota reached |

## Related Pages

- [Using the Dashboard](/en/services/streaming-service/nyan-streaming/dashboard/)
- [Feature Overview & Supported Protocols](/en/services/streaming-service/nyan-streaming/overview/)
