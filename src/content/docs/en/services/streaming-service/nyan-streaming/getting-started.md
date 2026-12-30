---
title: "Getting Started"
description: "Choose a node and stream key, publish from OBS, and verify playback in a browser or VRChat"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 2
---

:::note
**Nyan Streaming Japan does not support stream recording or file uploads.** References to recordings and media on this page describe features available on supported Nyan Streaming plans.
:::

:::note
The Nyan Streaming free server, `free.nyst.live`, can be used without registering for a dashboard. Use [dash.nyst.live](https://dash.nyst.live/) for Nyan Streaming and [dash.jp.nyst.live](https://dash.jp.nyst.live/) for Nyan Streaming Japan. Check the publishing and playback URLs for your service and agreement.
:::

# Getting Started

This guide walks through creating a stream key in the Nyan Streaming dashboard, publishing from OBS Studio, and checking the result in a browser or VRChat.

## Before You Begin

- [dash.nyst.live](https://dash.nyst.live/) / [dash.jp.nyst.live](https://dash.jp.nyst.live/)
- OBS Studio or another application that can publish H.264 / AAC over RTMP
- An organization (team) that will own the stream

When **Terms of Service** appears at first sign-in, read the terms and privacy policy, check the box and select **Agree and continue**. Declining signs you out. You may need to agree again after an update.

After signing in, select the organization you want to use from the team switcher in the upper-left corner. Plan limits, stream keys, viewing URLs, and recordings are managed per organization.

## 1. Create a Stream Key

1. As an Owner or a Sub-owner, select **Stream Keys → New key**.
2. Enter a recognizable name in **Description**. The plan applies to the organization.
3. Optionally set a viewing key, node or region in **Connection settings (optional)**, then select **Create**.
4. Open the key and select **Go Live → OBS**.

:::note
The **publish secret** and the **view key** contained in playback URLs are different values. Share only a viewing URL with viewers.
:::

## 2. Find the Ingest Details

### Choose a node

In **Stream Setup**, copy **Server URL** and the stream key separately for OBS. The viewer URL defaults to RTSPT, with HLS or WebRTC as fallbacks.

| OBS field  | Value from the dashboard    |
| ---------- | --------------------------- |
| Server     | RTMP ingest URL             |
| Stream Key | Publish stream key / secret |

:::caution
Treat the publish stream key like a password. Do not send it to viewers or expose it on stream or in screenshots. Regenerate the key in the dashboard if it is disclosed.
:::

## 3. Configure OBS Studio

Open **Settings → Stream** in OBS Studio and use these settings.

| Field             | Setting                                                                             |
| ----------------- | ----------------------------------------------------------------------------------- |
| Service           | Custom                                                                              |
| Server            | RTMP URL from the dashboard                                                         |
| Stream Key        | Publish secret from the dashboard                                                   |
| Video encoder     | H.264 (AVC)                                                                         |
| Audio encoder     | AAC                                                                                 |
| Rate control      | CBR recommended                                                                     |
| Video bitrate     | Start around 1,000–1,500 kbps and keep the organization total within the plan limit |
| Keyframe interval | 1 second recommended                                                                |

For WebRTC playback, set B-frames to 0.

:::caution
The input bitrate limit applies to the **combined total of every simultaneous stream in the organization**, not separately to each stream.
:::

## 4. Start and Verify the Stream

1. Select **Start Streaming** in OBS Studio.
2. Check that the dashboard shows an incoming bitrate for this key.
3. Check audio and video in **Watch → WebRTC / HLS / MoQ (Beta)**.
4. For VRChat, use the RTSPT (PC) or RTSP (Quest) playback URL in **Other regions and protocols**.

Choose RTSP or WebRTC (WHEP) when low latency matters, or HLS when browser compatibility matters most. See [Video Player Settings and Verification](/en/services/streaming-service/nyan-streaming/video-player-settings/) for VRChat player-specific guidance.

## 5. End the Stream

Stop streaming in OBS and verify that input has stopped. If recording was enabled, open **Recordings** after processing.

## Stream Directly from a Browser

In **Go Live → Browser Live**, allow microphone and camera or screen sharing to stream via WHIP.

## If Something Goes Wrong

If the stream does not start, has missing video or audio, or changes to a restriction screen, see [Troubleshooting](/en/services/streaming-service/nyan-streaming/troubleshooting/).

## Related Pages

- [Choosing a Node](/en/services/streaming-service/nyan-streaming/nodes/)
- [Streaming Methods (Ingest)](/en/services/streaming-service/nyan-streaming/streaming-methods/)
- [Viewing Methods (Playback)](/en/services/streaming-service/nyan-streaming/viewing-methods/)
- [Plans, Limits, and Policies](/en/services/streaming-service/nyan-streaming/plans-and-limits/)
- [Using the Dashboard](/en/services/streaming-service/nyan-streaming/dashboard/)
