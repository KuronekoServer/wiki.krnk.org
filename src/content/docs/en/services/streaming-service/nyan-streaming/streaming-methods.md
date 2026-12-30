---
title: "Streaming Methods (Ingest)"
description: "RTMP / RTSP / WHIP / SRT (MPEG-TS) · OBS · Browser Live"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 4
---

:::note
The Nyan Streaming free server, `free.nyst.live`, can be used without registering for a dashboard. Use [dash.nyst.live](https://dash.nyst.live/) for Nyan Streaming and [dash.jp.nyst.live](https://dash.jp.nyst.live/) for Nyan Streaming Japan. Check the publishing and playback URLs for your service and agreement.
:::

# Streaming Methods (Ingest)

For WebRTC playback, set H.264 in OBS to **0 B-frames and a 1-second keyframe interval**. Start with 1,000–1,500 kbps for video and keep total input, including audio, within the limit.

## Finding Your Streaming Address and Stream Key

Open a key in **Stream Keys**. Select **Stream Setup → Other regions and protocols** to reach **Streaming servers**. The examples use default ports. Replace `HOST` with the endpoint for each protocol and use the displayed URL if it differs.

See [Choosing a Service and Node](/en/services/streaming-service/nyan-streaming/nodes/) for services and connection hosts.

:::caution
Keep the ingest secret private. If it leaks, regenerate it and update your encoder settings.
:::

## RTMP (OBS, etc.)

Streaming from common streaming software (such as OBS Studio) is supported.

- OBS → RTMP (`1935/TCP`) → `rtmp://HOST/live`
- H.264 + AAC / `pcm_s16le`

`live` is an example application name. Paste the ingest secret separately in the OBS stream key field. The [Free tool](https://nyst.live/tools/) needs no registration and uses `rtmp://free.nyst.live/live` and the stream name.

We provide a profile that lets you easily configure OBS for low latency. Please use the [Low-Latency OBS Profile](/en/services/streaming-service/nyan-streaming/obs-profile/).

## WebRTC (WHIP)

In OBS select WHIP, enter `https://HOST:8443/whip` as the server and use the ingest secret as the bearer token. Use H.264 video and Opus audio.

## Browser Live

In **Go Live → Browser Live**, select a camera or shared screen and a microphone. Grant access in your browser.

For Free browser streaming, choose a name in [Tools](https://nyst.live/tools/) and open `https://free.nyst.live:8443/?name=NAME`.

## RTSP (Push)

From surveillance cameras and certain devices, you can stream directly via RTSP push streaming (ANNOUNCE → RECORD).

- `rtsp://HOST:554/SECRET`
- H.264 + AAC / `pcm_s16be` (L16)

## SRT (MPEG-TS)

Select Caller in your SRT encoder and copy the entire publish URL. The default is UDP 9000 with H.264 video and AAC audio.

`srt://HOST:9000?mode=caller&transtype=live&latency=120&streamid=%23%21%3A%3Ar%3DSECRET%2Cm%3Dpublish`

:::caution
`SECRET` is the ingest secret. Keep RTSP and SRT publish URLs private because they contain this key.
:::

## Multitrack Streaming (Enhanced Broadcasting)

For multitrack streams, OBS encodes and sends several H.264 renditions for adaptive HLS playback (ABR).

## Common Notes

- **No video / no audio**: Please check your codecs. Video should be H.264 and audio should be AAC by default. For details, see the [Supported Codecs List](/en/services/streaming-service/nyan-streaming/codecs/).
- **Stream suddenly disconnects**: Please check whether you have reached the limits for continuous streaming time or bitrate. For details, see [Plans, Limits, and Policies](/en/services/streaming-service/nyan-streaming/plans-and-limits/).
