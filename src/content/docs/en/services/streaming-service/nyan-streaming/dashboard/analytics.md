---
title: "Analytics"
description: "Inspect live viewers, bitrate, stream health, and authentication logs"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 4
---

**Analytics** shows the current organization's live streams through real-time values and time-series data.

![Viewers tab in Analytics showing trends in concurrent viewers and input bitrate](/images/nyan-streaming/dashboard/analytics.png)

:::note
The screenshots on this page show the Japanese interface.
:::

## 4 tabs

| Tab                    | What it shows                                                                  |
| ---------------------- | ------------------------------------------------------------------------------ |
| **Viewers**            | Active streams, concurrent viewers, aggregate input bitrate, and a live chart |
| **Over time**            | Viewer and traffic history for a selected period                               |
| **Performance**        | Average ingest/egress, key rankings, and viewer protocol mix                   |
| **Authentication Logs** | Recent publish authentication result, user, IP address, and time               |

## Viewers and stream health

Compare live organization totals with viewers, input and output bitrate and playback protocols per key.

### Free · 6 h / Standard · 30 d / Pro · 180 d / Enterprise · 365 d

Choose a time range within your plan's analytics retention window. These periods do not refer to recordings.

Ingest is traffic from the publisher into the server; egress is traffic from the server to viewers. If ingest stays at 0, inspect the publishing side. If egress does not rise, verify the playback URL and authentication.

## Performance

Review stream keys ranked by ingest bitrate, the HLS/WHEP/RTSP protocol mix, per-stream averages, and the last update time. This is useful before and after changing encoder or playback settings.

## Authentication Logs

Monitor successful and failed publish authentication attempts. Repeated failures usually call for checking the stream key, ingest secret, publish URL, and source-IP rules. The secret itself is never displayed in the log.

:::note
Live cards and rankings are empty when nothing is publishing. If the control-plane error remains after reloading, continue with [Troubleshooting](/en/services/streaming-service/nyan-streaming/troubleshooting/).
:::

## Related pages

- [Stream Keys](/en/services/streaming-service/nyan-streaming/dashboard/stream-keys/)
- [Activity](/en/services/streaming-service/nyan-streaming/dashboard/activity/)
- [Troubleshooting](/en/services/streaming-service/nyan-streaming/troubleshooting/)
