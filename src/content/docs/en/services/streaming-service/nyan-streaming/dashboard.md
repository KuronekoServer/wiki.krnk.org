---
title: "Using the Dashboard"
description: "Dashboard layout and task-oriented guides for Nyan Streaming"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 8
---

:::note
**Nyan Streaming Japan does not support stream recording or file uploads.** References to recordings and media on this page describe features available on supported Nyan Streaming plans.
:::

:::note
The Nyan Streaming free server, `free.nyst.live`, can be used without registering for a dashboard. Use [dash.nyst.live](https://dash.nyst.live/) for Nyan Streaming and [dash.jp.nyst.live](https://dash.jp.nyst.live/) for Nyan Streaming Japan. Check the publishing and playback URLs for your service and agreement.
:::

On first use, follow [Getting started](/en/services/streaming-service/nyan-streaming/getting-started/) to accept the terms and set up your stream.

:::note
Settings and usage data are managed **per organization (team)**. After signing in, select the team you want to manage from the switcher in the top-left corner.
:::

The home page shows live streams, concurrent viewers, key counts, server health and recent activity. Storage usage appears when available.

:::note
The screenshots show an Enterprise organization using the Japanese interface. Limits and storage depend on the contract. Server and region counts can change.
:::

**Nyan Streaming**

![Dashboard with live streams, storage usage, server status and recent activity](/images/nyan-streaming/dashboard/overview.png)

**Nyan Streaming Japan**

![Japan dashboard with Music Reports in the organization menu](/images/nyan-streaming/dashboard/overview-japan.png)

## Guides by Task

| What you want to do                                  | Guide                              |
| ---------------------------------------------------- | ---------------------------------- |
| Manage publish keys and ingest/playback URLs | [Stream Keys](/en/services/streaming-service/nyan-streaming/dashboard/stream-keys/) |
| Monitor and adjust live audio | [Live Mixer](/en/services/streaming-service/nyan-streaming/live-mixer/) |
| Find and save cloud recordings | [Recordings](/en/services/streaming-service/nyan-streaming/dashboard/archives/) |
| Manage files delivered through the CDN | [Media](/en/services/streaming-service/nyan-streaming/dashboard/media/) |
| Check viewers and stream health | [Analytics](/en/services/streaming-service/nyan-streaming/dashboard/analytics/) |
| Investigate authentication and configuration changes | [Activity](/en/services/streaming-service/nyan-streaming/dashboard/activity/) |
| Check streaming-node availability | [Server Status](/en/services/streaming-service/nyan-streaming/dashboard/servers/) |
| Nyan Streaming Japan · Report JASRAC / NexTone-managed music | [Music Reports](/en/services/streaming-service/nyan-streaming/dashboard/music-reports/) |
| Invite members and manage roles | [Users](/en/services/streaming-service/nyan-streaming/dashboard/users/) |
| Configure the organization, billing, notifications, and security | [Settings](/en/services/streaming-service/nyan-streaming/dashboard/settings/) |

## Multiview

![Multiview with global playback controls and protocol and pin controls for each stream](/images/nyan-streaming/dashboard/multiview.png)

1. Select an organization and open **Multiview** to monitor video and live status for several keys at once.
2. Set **Global protocol** to **Auto**, WebRTC, MoQ (Beta) or HLS. Auto tries available modes in order from WebRTC to MoQ to HLS, skipping WebRTC for B-frames.
3. Override **Protocol** per tile or select **Follow global setting** to reset it. Adjust volume and mute individually. When capacity or bandwidth is limited, unmuted and pinned tiles take priority.

## Notifications

Open the bell to view all notifications, filter unread items or mark all as read. Choose delivery channels in **Settings → Notifications**.

## Related Pages

- [Getting Started](/en/services/streaming-service/nyan-streaming/getting-started/)
- [Streaming Methods](/en/services/streaming-service/nyan-streaming/streaming-methods/)
- [Plans, Limits & Policies](/en/services/streaming-service/nyan-streaming/plans-and-limits/)
- [Troubleshooting](/en/services/streaming-service/nyan-streaming/troubleshooting/)
