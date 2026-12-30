---
title: "Feature Overview & Supported Protocols"
description: "An overview of Nyan Streaming's supported protocols, codecs, latency, and main features"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 3
---

:::note
**Nyan Streaming Japan does not support stream recording or file uploads.** References to recordings and media on this page describe features available on supported Nyan Streaming plans.
:::

# Feature Overview & Supported Protocols

[Nyan Streaming](https://nyst.live/) supports international streaming, recording and uploads. [Nyan Streaming Japan](https://jp.nyst.live/) serves Japan. Report covered music by email on the standard service and through the dashboard on Japan. See [Music Reports](/en/services/streaming-service/nyan-streaming/dashboard/music-reports/).

## Supported Protocols

### Streaming (Ingest)

| [Go Live](/en/services/streaming-service/nyan-streaming/streaming-methods/) | H.264 |
| --- | --- |
| RTMP | OBS · AAC / PCM (`pcm_s16le`) |
| WebRTC (WHIP) | Browser Live / OBS · Opus |
| RTSP | ANNOUNCE / RECORD · AAC / L16 (`pcm_s16be`) |
| SRT | Caller · MPEG-TS · AAC |

### Viewing (Playback)

| [Watch](/en/services/streaming-service/nyan-streaming/viewing-methods/) | H.264 |
| --- | --- |
| RTSP / RTSPT | VRChat · AVPro |
| WebRTC (WHEP) | Opus |
| MoQ (Beta) | WebTransport / WebSocket · AAC / Opus |
| RTMP | AAC |
| HLS | TS / fMP4 · AAC |
| SRT | Caller · MPEG-TS · AAC |

:::note
If you are aiming for the lowest latency, use **RTSP** or **WebRTC (WHEP)**; if you prioritize compatibility, use **HLS**. Due to how it works, HLS has higher latency than the other methods.
:::

## Supported Codecs

Video stays in H.264. Audio is converted to suit the playback protocol. [Supported codecs](/en/services/streaming-service/nyan-streaming/codecs/)

## Main Features

- [Multiview](/en/services/streaming-service/nyan-streaming/dashboard/) — Monitor several streams together.
- **Recording (Archive)** — Record streams to watch or download later (available depending on your plan and settings).
- **Restreaming (Relay)** — Simultaneously forward received streams to external RTMP destinations such as YouTube and Twitch.
- **Program output (Channel / Live Switcher)** — Switch which stream is currently playing on your organization's URL while keeping viewers connected.
- **Multiple nodes / regions** — Stream and view from multiple servers (nodes), supporting region-based delivery.
- [Live Mixer](/en/services/streaming-service/nyan-streaming/live-mixer/) — Check and adjust audio levels for each stream.
- **Enhanced Broadcasting** — Switch HLS quality using the H.264 renditions supplied by OBS.
- **Dashboard management** — Manage stream keys, viewing URLs, recordings, API keys, IP rules, notifications, teams (organizations), and more from the web.
- **Public API** — Provides an API to retrieve server status, streaming status, and viewer counts.

## Related Pages

- [Choosing a Node](/en/services/streaming-service/nyan-streaming/nodes/)
- [Streaming Methods (Ingest)](/en/services/streaming-service/nyan-streaming/streaming-methods/)
- [Viewing Methods (Playback)](/en/services/streaming-service/nyan-streaming/viewing-methods/)
- [Supported Codecs List](/en/services/streaming-service/nyan-streaming/codecs/)
- [Plans, Limits & Policies](/en/services/streaming-service/nyan-streaming/plans-and-limits/)
- [Using the Dashboard](/en/services/streaming-service/nyan-streaming/dashboard/)
- [Public API](/en/services/streaming-service/nyan-streaming/api/)
- [Low-latency OBS Profile](/en/services/streaming-service/nyan-streaming/obs-profile/)
- [Video Player Settings / Verification](/en/services/streaming-service/nyan-streaming/video-player-settings/)
