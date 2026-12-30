---
title: "Viewing (Playback) Methods"
description: "HLS / RTSP / RTSPT / RTMP / WebRTC (WHEP) / SRT / MoQ (Beta)"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 5
---

:::note
The Nyan Streaming free server, `free.nyst.live`, can be used without registering for a dashboard. Use [dash.nyst.live](https://dash.nyst.live/) for Nyan Streaming and [dash.jp.nyst.live](https://dash.jp.nyst.live/) for Nyan Streaming Japan. Check the publishing and playback URLs for your service and agreement.
:::

# Viewing (Playback) Methods

Open a key in **Stream Keys**. Select **Stream Setup → Other regions and protocols** to reach **Streaming servers**. The examples use default ports. Replace `HOST` with the endpoint for each protocol and use the displayed URL if it differs.

## Checking the Viewing URL

`ORG` is the organization slug and `VIEW` is the viewing key. On the registration-free server, use just the stream name instead.

:::note
Share only playback URLs. Regenerating the ingest secret leaves the viewing key unchanged.
:::

## HLS

- HTTPS (443) · TS: `https://HOST/ORG/VIEW/index.m3u8`
- fMP4: `https://HOST/ORG/VIEW/index.fmp4.m3u8`
- Free: `https://free.nyst.live/NAME/index.m3u8`

Open the URL in Safari, VLC or a player with hls.js. For adaptive playback with multiple renditions, use `master.m3u8` or `master.fmp4.m3u8`.

### Lock the resolution

Fixed URLs are not shown on the dashboard. For 720p, replace the last filename as follows.

- `https://HOST/ORG/VIEW/720p.m3u8`
- `https://HOST/ORG/VIEW/720p.fmp4.m3u8`

The stream must include that height. A single rendition supports only its original height. If the rendition is missing or a relay returns 404, use the regular URL.

## RTSP / RTSPT (554)

- `rtsp://HOST/ORG/VIEW`
- TCP: `rtspt://HOST/ORG/VIEW`
- Free · PC: `rtspt://free.nyst.live/NAME`
- Free · Quest: `rtsp://free.nyst.live/NAME`

[VRChat · AVPro](/en/services/streaming-service/nyan-streaming/video-player-settings/) · [Video Player Allowed Domains](/en/services/streaming-service/nyan-streaming/vrchat-world-domains/)

## RTMP (1935/TCP)

`rtmp://HOST/ORG/VIEW`

## SRT (9000/UDP)

`srt://HOST:9000?mode=caller&transtype=live&streamid=read:ORG/VIEW`

Paste the playback URL into an SRT player. Use the organization slug and viewing key after `read:`.

## WebRTC (WHEP) / MoQ (Beta)

- WHEP: `https://HOST:8443/whep/ORG/VIEW`
- Free: `https://free.nyst.live:8443/?name=NAME`

In the key's **Watch** tab, choose WebRTC, HLS or **MoQ (Beta)**. MoQ requires browser and node support. Switch to WebRTC or HLS if playback fails.

## Watch live

- Nyan Streaming: `https://dash.nyst.live/watch/ORG/VIEW`
- Nyan Streaming Japan: `https://dash.jp.nyst.live/watch/ORG/VIEW`

Viewers can open these pages in a browser. Omit `/VIEW` for a channel. Select playback with `?protocol=auto`, `?protocol=webrtc`, `?protocol=moq` or `?protocol=hls`.

MoQ uses WebTransport (default UDP 443) or WebSocket (HTTPS 443).

## Channel

For a channel, omit the viewing key. The URL stays the same when the source changes.

`https://HOST/ORG/index.m3u8`

## Related Pages

- [Choosing a Node](/en/services/streaming-service/nyan-streaming/nodes/)
- [List of Supported Codecs](/en/services/streaming-service/nyan-streaming/codecs/)
- [Video Player Settings / Verification](/en/services/streaming-service/nyan-streaming/video-player-settings/)
