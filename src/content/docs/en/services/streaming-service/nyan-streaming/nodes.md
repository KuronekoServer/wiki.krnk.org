---
title: "Choosing a Service and Node"
description: "Connection hosts for Nyan Streaming and Nyan Streaming Japan"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 3
---

:::note
**Nyan Streaming Japan does not support stream recording or file uploads.** References to recordings and media on this page describe features available on supported Nyan Streaming plans.
:::

# Choose a service and node

[Nyan Streaming](https://nyst.live/) Free streams from 1 site in Japan and can be watched abroad. Standard and Pro offer a choice of 1 site in Japan or global distribution. [Nyan Streaming Japan](https://jp.nyst.live/) serves domestic audiences. Choose Nyan Streaming for international distribution.

These are examples. Use the hostname in the actual playback URL, which may differ for your service or node.

| Service | Host | Notes |
| --- | --- | --- |
| Nyan Streaming free server | `free.nyst.live` | For the free server; see the tools on the official site. |
| Nyan Streaming standard server | `stream.nyst.live` | Use the publishing and playback URLs shown in the dashboard. |
| Nyan Streaming Enterprise node | Custom | Custom configuration; check your agreement or dashboard for the host and conditions. |
| Nyan Streaming Japan | `stream.jp.nyst.live` | Japan service. Check the official site and Music Reports for eligible works and reporting. |

Check available endpoints under **Stream Keys → Other regions and protocols**. Filters are saved in your browser. To change servers, update the URL in your encoder and recheck the playback URL. Each key normally publishes to 1 server at a time unless the organization has permission for multiple nodes.

For VRChat, register the hostname from the playback URL. Check the displayed URL for custom nodes.

## Server region maps

Green means online, yellow means under maintenance and red means offline. Check [Server Status](/en/services/streaming-service/nyan-streaming/dashboard/servers/) as well.

### Nyan Streaming

![Nyan Streaming server region map](https://api.nyst.live/api/v1/servers/map.svg)

### Nyan Streaming Japan

![Nyan Streaming Japan server region map](https://api.jp.nyst.live/api/v1/servers/map.svg)

- [Nyan Streaming](https://nyst.live/)
- [Nyan Streaming Japan](https://jp.nyst.live/)
- [VRChat](/en/services/streaming-service/nyan-streaming/vrchat-world-domains/)
