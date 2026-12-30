---
title: "Supported Codecs"
description: "Codecs available for streaming and viewing on Nyan Streaming (current server)"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 6
---

# Supported Codecs

Send H.264 (AVC) video. The server does not re-encode video to create other resolutions.

## Audio by protocol

| Protocol | Input | Playback |
| --- | --- | --- |
| RTMP | AAC / PCM (`pcm_s16le`) | AAC |
| RTSP | AAC / L16 (`pcm_s16be`) | AAC / L16 |
| SRT (MPEG-TS) | AAC | AAC |
| WebRTC | WHIP · Opus | WHEP · Opus |
| HLS | — | AAC |
| MoQ (Beta) | — | AAC / Opus |

Use `pcm_s16be` (L16) for RTSP input and `pcm_s16le` for RTMP input. Use RTSP to listen in PCM. HLS, RTMP and SRT playback use AAC. WebRTC (WHEP) uses Opus.

Without effects, WHEP can use the original WHIP Opus audio. The server also converts it to AAC for other players. AAC input is converted to Opus for WHEP.

## Upmixing

When upmixing stereo input, AAC output is 5.1 (6 channels) and PCM output is 8 channels. WebRTC playback is stereo. Test with a multichannel player.

## About Viewing in VRChat

RTSP / RTSPT · H.264 + AAC / L16
Use RTSPT on PC and RTSP on Quest. See [Video Player Settings](/en/services/streaming-service/nyan-streaming/video-player-settings/).
