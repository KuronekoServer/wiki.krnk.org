---
title: "Stream Keys and Channel Output"
description: "Create stream keys and manage connection URLs, recording, restreaming, audio effects, and channel output"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 1
---

:::note
**Nyan Streaming Japan does not support stream recording or file uploads.** References to recordings and media on this page describe features available on supported Nyan Streaming plans.
:::

Use **Stream Keys** to create, rotate, and revoke streaming credentials and to find the URLs you share with viewers.

![Stream key list and channel source selector](/images/nyan-streaming/dashboard/stream-keys.png)

:::note
The screenshots on this page show the Japanese interface.
:::

## Create a Key

1. As an Owner or a Sub-owner, select **Stream Keys → New key**.
2. Enter a recognizable name in **Description**. The plan applies to the organization.
3. Optionally set a viewing key, node or region in **Connection settings (optional)**, then select **Create**.
4. Open the key and select **Go Live → OBS**.

In **Stream Setup**, copy **Server URL** and the stream key separately for OBS. The viewer URL defaults to RTSPT, with HLS or WebRTC as fallbacks.

![Stream Setup and the OBS section of the Go Live tab on the key details page](/images/nyan-streaming/dashboard/stream-key-detail.png)

If the view key is blank, one is generated randomly. Custom view keys may contain letters, numbers, hyphens (`-`), and underscores (`_`). The ingest secret is always random.

See [Choosing a Service and Node](/en/services/streaming-service/nyan-streaming/nodes/) for services and connection hosts.

:::caution
If the ingest secret leaks, select **Regenerate** and update the key in your encoder. Copy the RTSP or SRT publish URL again as well.
:::

## Ingest and Playback Addresses

Select **Stream Setup → Other regions and protocols** to jump to **Streaming servers** under **Go Live → OBS**. Choose a node and an available region, then select the publishing protocol. Copy the publishing and viewing URLs separately. Their hostnames can differ.

| Purpose  | Available information                                                                             |
| -------- | ------------------------------------------------------------------------------------------------- |
| [Go Live](/en/services/streaming-service/nyan-streaming/streaming-methods/) | RTMP / RTSP / SRT / WHIP |
| [Viewer URLs](/en/services/streaming-service/nyan-streaming/viewing-methods/) | HLS / WebRTC (WHEP) / RTSP / RTSPT / RTMP / SRT |
| **Effective limits** | Concurrent viewers and input bitrate across the organization, restream destinations per key and storage allocation |

Selecting a node in the dashboard does not pin the key to that node. The URL configured in OBS or your player determines the actual connection target.

![Streaming server protocol selector, viewer URLs and effective limits](/images/nyan-streaming/dashboard/stream-key-addresses.png)

In the standard service example, OBS publishes to `rtmp://ingress.nyst.live/live` and viewers connect to `stream.nyst.live`. Only available protocols appear.

The example shows an Enterprise organization. Check **Effective limits** in your own organization.

## Key Detail Tabs

| Tab                   | What it does                                                |
| --------------------- | ----------------------------------------------------------- |
| **Go Live** | OBS / Browser Live (WHIP) |
| **Watch** | WebRTC (WHEP) / HLS / MoQ (Beta) |
| **Analytics** | Viewers and bitrate by key and node |
| **Recordings** | Nyan Streaming · [Recordings](/en/services/streaming-service/nyan-streaming/dashboard/archives/) |
| **Advanced Settings** | Restreams / Audio effects / HLS settings (after approval) |

![Watch tab with WebRTC, HLS and MoQ (beta) playback options](/images/nyan-streaming/dashboard/stream-key-watch.png)

### Advanced Settings → Restreams

Select **Add destination** and enter the external RTMP destination name and URL. Turn on **Forwarding**. Streaming with this key starts forwarding to enabled destinations.

![Add destination button and forwarding switch for restreams](/images/nyan-streaming/dashboard/stream-key-restream.png)

### Advanced Settings → Audio effects

Adjust EQ, reverb, automatic volume, compression, limiting and upmixing. See [Live Mixer](/en/services/streaming-service/nyan-streaming/live-mixer/) for live controls.

In **My presets**, name and save the current settings to load them again later.

![Audio effects with saved presets, preamp and equalizer](/images/nyan-streaming/dashboard/stream-key-audio.png)

### HLS settings

On a paid plan, an Owner or Sub-owner can apply under **Settings → General → Request HLS settings**. After approval, **Advanced Settings → HLS settings** appears. Set the segment length, playlist size and playback start position. Blank fields use defaults. Changes take effect the next time HLS starts.

## Program Out (Channel)

When channels are available on Pro or Enterprise, switch the source key while keeping the same organization URL. Channels are unavailable if the storage quota is explicitly set to 0.

- Select a key or choose **Off air**.
- The switch takes effect on a keyframe of the new video.
- Use matching resolution, frame rate, codecs, and audio settings before and after the switch.

## When a Key Is Suspended

Check the reason in the list. Timed restrictions show the expiry time. [Troubleshooting](/en/services/streaming-service/nyan-streaming/troubleshooting/)

## Related Pages

- [Streaming Methods](/en/services/streaming-service/nyan-streaming/streaming-methods/)
- [Viewing Methods](/en/services/streaming-service/nyan-streaming/viewing-methods/)
- [Supported Codecs](/en/services/streaming-service/nyan-streaming/codecs/)
- [Plans & Limits](/en/services/streaming-service/nyan-streaming/plans-and-limits/)
