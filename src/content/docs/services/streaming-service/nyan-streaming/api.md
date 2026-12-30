---
title: "公開 API"
description: "Nyan Streaming の公開 API（サーバー稼働状況・配信状況・視聴者数の取得）の仕様と使い方"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 10
---

# 公開 API

Nyan Streaming は、**サーバーの稼働状況**や**組織の配信状況・視聴者数**を取得できる読み取り専用の公開 API を提供しています。自作サイトへのライブ表示、視聴者数の外部集計、監視ツールとの連携などにご利用いただけます。

- Nyan Streaming: `https://api.nyst.live/api/v1`
- Nyan Streaming Japan: `https://api.jp.nyst.live/api/v1`

以下のパスはこのベース URL に続けます。すべて読み取り専用の GET です。

## 認証

`/status` と `/viewers/{streamkey}` は利用するサービスの **設定 → APIキー** で発行したキーを使います。

```
Authorization: Bearer <YOUR_API_KEY>
```

- API キーは `nyst_live_` から始まる文字列です。
- 発行時のみキーが表示されます。**その場でコピー**してください（再表示されません）。
- キーには任意で**有効期限**を設定できます。不要になったキーはダッシュボードから**失効**できます。
- GET `/health` · `/openapi.json` · `/servers/map.svg` — 認証不要

:::caution
API キーは機密情報です。公開リポジトリやクライアントサイドのコードに直接埋め込まないでください。漏れた場合はダッシュボードから失効し、新しいキーを発行してください。
:::

## レート制限

`/status` と `/viewers/{streamkey}` は組織の全 API キーで **毎時 100 回**の既定枠を共有します。毎正時にリセットされます。成功時のヘッダーを保存してください。

- `X-RateLimit-Limit` — 上限
- `X-RateLimit-Remaining` — 残り回数
- `X-RateLimit-Reset` — 次のリセット時刻（Unix 秒）

429 の場合は `Retry-After` がないこともあります。次のリセットまで待ちます。

## OpenAPI 仕様

機械可読な **OpenAPI 3.1** 仕様を配布しています。Swagger / Postman などに読み込めます。

```
https://api.nyst.live/api/v1/openapi.json
```

## レスポンス形式

`/openapi.json` は仕様書、`/servers/map.svg` はリージョン地図（`image/svg+xml`）を直接返します。その他の JSON 応答の例です。

```json
{"success":true,"data":{"all_servers_online":false,"online_servers":0,"offline_servers":0,"total_servers":0,"servers":[]},"request_id":"…"}
```

```json
{"success":false,"error":{"code":"UNAUTHORIZED","message":"Invalid API key"},"request_id":"…"}
```

## エンドポイント

### GET /health — サーバー稼働状況（認証不要）

全配信ノードのオンライン状況を返します。

```bash
curl https://api.nyst.live/api/v1/health
```

`servers[]` の各要素には `id`, `label`, `region`, `status`, `last_heartbeat`, `online` が含まれます。

### GET /status — 組織の全ストリーム視聴者数（要 API キー）

API キーが属する組織の、全ストリームキーと現在の視聴者数を返します。

```bash
curl https://api.nyst.live/api/v1/status \
  -H "Authorization: Bearer $NYST_API_KEY"
```

- `data`: `organization_id`, `total_streams`, `total_viewers`, `moq_viewers`, `streams[]`
- `streams[]`: `stream_key_id`, `stream_id`, `name`, `status`, `viewer_count`, `moq_viewers`

`status` はキーの状態です。`total_streams` には配信中でないキーも含まれます。`moq_viewers` は視聴者数の内数です。

### GET `/viewers/{streamkey}`

同じ組織の `stream_id` または `stream_key_id` を指定します。配信用シークレットを URL に入れないでください。

```bash
curl https://api.nyst.live/api/v1/viewers/STREAM_ID \
  -H "Authorization: Bearer $NYST_API_KEY"
```

- `data`: `organization_id`, `stream`, `viewer_count`, `moq_viewers`, `node_viewers[]`, `total_node_viewers`
- `stream`: `stream_key_id`, `stream_id`, `name`, `status`
- `node_viewers[]`: `node_id`, `node_label`, `region`, `viewer_count`, `moq_viewers`

### GET `/public/playback/{org_slug}/{view_key}`

チャンネルは `/public/playback/{org_slug}` です。認証不要で、視聴情報を取得します。OpenAPI 掲載の集計 API とは別の制限があり、429 または接続先がない場合は 503 `PLAYBACK_UNAVAILABLE` を返します。

- `data`: `schema`, `source`, `source_epoch`, `b_frames`, `webrtc_eligible`, `video_codec`, `audio_codec`, `estimated_kbps`, `whep_url`, `hls_url`, `monitor_required_v1`, `moq`

## 主なエラー

| HTTP | code                  | 内容                                     |
| ---- | --------------------- | ---------------------------------------- |
| 401 | `UNAUTHORIZED` | キーなし・無効・失効・期限切れ |
| 403 | `FORBIDDEN` | 組織の利用停止 |
| 404  | `NOT_FOUND`           | 指定したストリームが組織内に見つからない |
| 429 | `RATE_LIMITED` | リクエスト上限超過 |

## 関連ページ

- [ダッシュボードの使い方](/services/streaming-service/nyan-streaming/dashboard/)
- [機能概要・対応プロトコル](/services/streaming-service/nyan-streaming/overview/)
