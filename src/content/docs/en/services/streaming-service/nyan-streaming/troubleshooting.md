---
title: "Troubleshooting"
description: "Resolve publishing and playback issues and understand bitrate, 24-hour, and terms-of-service restrictions"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 9
---

:::note
**Nyan Streaming Japan does not support stream recording or file uploads.** References to recordings and media on this page describe features available on supported Nyan Streaming plans.
:::

# Troubleshooting

First, open the stream-key list and key details in the dashboard. Check the key status, input bitrate, selected node and region, and any restriction banner.

## Start with the Symptom

| Symptom                         | Check first                                                                                                 |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Publishing does not start       | RTMP URL and publish secret, node health, and any restriction banner on the key                             |
| No video                        | Confirm that the video codec is H.264 (AVC)                                                                 |
| No sound | Check [audio formats](/en/services/streaming-service/nyan-streaming/codecs/). WebRTC uses Opus, RTMP PCM input uses `pcm_s16le` and RTSP uses `pcm_s16be` |
| SRT connection fails | Check Caller, UDP 9000, MPEG-TS and whether you copied the correct ingest or playback URL |
| MoQ (Beta) fails | Switch to WebRTC or HLS |
| RTSP publishing does not start | Check whether your provider restricts port 554 or RTSP traffic                                              |
| HLS does not play in a browser  | Confirm that the URL ends in `.m3u8`; outside Safari, use an hls.js-compatible player                       |
| Playback fails in VRChat        | Use an AVPro-compatible player and an RTSP / RTSPT URL, with Stream Mode / Low Latency enabled              |
| VRChat Public playback fails    | Check the [world domain allowlist](/en/services/streaming-service/nyan-streaming/vrchat-world-domains/) and `Allow Untrusted URLs` |
| Latency is too high             | Use RTSP or WebRTC (WHEP) instead of HLS when possible                                                      |
| The stream stopped unexpectedly | Check notifications and restriction banners for bitrate, 24-hour continuous streaming, or a terms violation |

## Only RTSP Publishing Fails

Check the publish URL and access to port 554. If RTSP is unavailable, try RTMP (AAC) or WHIP (Opus).

## A Restriction Screen Appeared

When publishing is stopped for bitrate, 24-hour continuous streaming, or a terms-of-service violation, viewers see a reason-specific warning screen in place of the normal stream. The key list in the dashboard shows the reason, and automatic restrictions also show their scheduled lift time.

:::note
On `free.nyst.live` without registration, the stream name is blocked for 1 hour after 10 continuous minutes above 3,000 kbps or 3 hours after 24 hours of streaming. Both expire automatically. The following sections cover organization keys.
:::

### More Than 24 Hours of Continuous Streaming

After 24 hours of continuous streaming on a node with this limit, all organization keys are blocked for 3 hours and then released automatically.

![Restriction screen for more than 24 hours of continuous streaming](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-jp.png)

**What to do**

1. Check the scheduled lift time in the dashboard.
2. Publishing cannot resume until the restriction lifts.
3. Start a new publishing session after it lifts.
4. Check the conditions for long streams in the service dashboard or [contact us](https://krnk.org/contact/).

### Input Bitrate Limit Exceeded

Among keys streaming continuously for 10 minutes while the organization exceeds its limit, the newest are disconnected first and blocked for 1 hour each. At 3 key restrictions in 30 days the entire organization is blocked for 24 hours. Both blocks expire automatically.

![Restriction screen for exceeding the input bitrate limit](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-jp.png)

**What to do**

1. Add up the video and audio bitrates from every encoder publishing at the same time.
2. Lower the bitrate of each stream or stop unnecessary streams until the organization total is within the limit.
3. Check the affected keys' scheduled lift time in the dashboard.
4. Reconnect when the block expires. [Add bitrate](/en/services/streaming-service/nyan-streaming/plans-and-limits/) if needed.

### Other Terms-of-Service Violations

A terms violation may block an individual key, all keys in an organization or all keys in organizations owned by the affected user. There is no automatic expiry. Review the notice, correct the violation and [contact support](https://krnk.org/contact/).

![Restriction screen for a terms-of-service violation](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-jp.png)

[Nyan Streaming](https://nyst.live/terms/) / [Nyan Streaming Japan](https://jp.nyst.live/terms/)

## Other Limits

### Concurrent Viewers

When the organization's concurrent viewer count reaches the plan limit, new viewer connections are rejected. Current viewers remain connected. Free capacity or change the plan / viewer add-on to accept more viewers.

### Storage Capacity

Recording stops automatically when the organization reaches its storage quota. Publishing continues, and footage up to the stop point is uploaded. Delete unneeded archives or media, or add storage capacity.

### Regional Restrictions

Check [regional availability](/en/services/streaming-service/nyan-streaming/nodes/) and the actual playback URL. Streams from Japan can sometimes be viewed abroad.

## Information to Include When Contacting Support

- Organization name and stream-key **display name**; never send the publish secret
- Time of the issue and time zone
- Node / region and protocol used (RTMP / RTSP / HLS / WebRTC)
- Error or restriction reason shown in the dashboard
- If attaching OBS statistics or logs, remove publish secrets and personal information first

## Related Pages

- [Choosing a Node](/en/services/streaming-service/nyan-streaming/nodes/)
- [Getting Started](/en/services/streaming-service/nyan-streaming/getting-started/)
- [Supported Codecs](/en/services/streaming-service/nyan-streaming/codecs/)
- [Plans, Limits, and Policies](/en/services/streaming-service/nyan-streaming/plans-and-limits/)
- [Using the Dashboard](/en/services/streaming-service/nyan-streaming/dashboard/)
