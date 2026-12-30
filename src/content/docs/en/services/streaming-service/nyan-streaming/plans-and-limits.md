---
title: "Plans, Limits, and Policies"
description: "An overview of how plans work, the limits on streaming and viewing, and usage policies"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 7
---

:::note
**Nyan Streaming Japan does not support stream recording or file uploads.** References to recordings and media on this page describe features available on supported Nyan Streaming plans.
:::

# Plans, Limits, and Policies

## Plans

Prices, keys, concurrent viewers and input bitrate are per organization. Add up viewers and bitrate across all simultaneous streams. Restream destinations are per key. Retention refers to analytics.

| Plan | Monthly JPY | Keys | Viewers | kbps | Storage GB | Destinations | Analytics |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Free | 0 | 1 | 20 | 2,000 | 0 | 0 | 6 h |
| Standard | 660 | 3 | 100 | 4,000 | 10 | 1 | 30 d |
| Pro | 1,320 | 6 | 200 | 8,000 | 20 | 3 | 180 d |
| Enterprise | ※ | ※ | ※ | ※ | ※ | ※ | 365 d |

※ Enterprise pricing and limits depend on your contract. h = hours, d = days.

- [Nyan Streaming](https://nyst.live/pricing/) supports JPY, USD, EUR, KRW and TWD. Once set, the organization's billing currency is locked. Recordings and uploads share storage.
- [Nyan Streaming Japan](https://jp.nyst.live/pricing/) lists Standard, Pro and Enterprise in JPY only. The storage column does not apply.

### Plan & add-ons

1. As an Owner or a Sub-owner, open **Settings → Billing → Plan & add-ons**.
2. On Standard or Pro, choose a quantity for **Extra bitrate (Standard+)**. Each **500 kbps costs JPY 550/month**. No approval is required.
3. Select **Apply changes**, review the amount and confirm payment. If you have no card on file, select **Add a card and continue**. [Contact support](https://krnk.org/contact/) for Enterprise or if billing is unavailable.

### Nyan Streaming monthly prices by currency

| Monthly | JPY | USD | EUR | KRW | TWD |
| --- | ---: | ---: | ---: | ---: | ---: |
| Standard | 660 | 4.50 | 4.00 | 6,500 | 150 |
| Pro | 1,320 | 9.00 | 8.00 | 13,000 | 300 |
| +500 kbps | 550 | 3.75 | 3.30 | 5,400 | 125 |
| Pro · +1 key | 330 | 2.25 | 2.00 | 3,250 | 75 |
| Standard / Pro · +5 GB | 330 | 2.25 | 2.00 | 3,250 | 75 |
| +50 viewers (Pro) | 550 | 3.75 | 3.30 | 5,400 | 125 |

## Main Limits on Streaming and Viewing

### Streaming for 24 hours

On regular nodes with the duration limit enabled, a continuous 24-hour broadcast is disconnected. **All keys in the organization** are blocked for 3 hours, then released automatically.

A warning is triggered at 18 hours. When you receive it, check your end time, stop the stream and allow at least 3 hours before restarting.

### Excess input bitrate

While the organization is over its limit, keys that stream continuously for 10 minutes become eligible for disconnection. The newest of those streams are stopped first until the total is within the limit. Each stopped key is blocked for 1 hour and counts as 1 strike. At 3 strikes in 30 days, publishing is blocked across the organization for 24 hours. Both restrictions expire automatically.

### free.nyst.live

The registration-free server allows **3,000 kbps** for uses including screen sharing. The stream name is blocked for 1 hour after 10 continuous minutes over the limit, or for 3 hours after 24 hours of continuous streaming. Both blocks expire automatically. The dashboard Free plan allows **2,000 kbps**.

## Screens Shown to Viewers During a Restriction

Regular nodes may show a warning explaining the restriction. Check the key list for the expiry time.

### More Than 24 Hours of Continuous Streaming

![Restriction screen for more than 24 hours of continuous streaming](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-jp.png)

### Bitrate Limit Exceeded

![Restriction screen for exceeding the input bitrate limit](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-jp.png)

### Other Terms-of-Service Violations

![Restriction screen for a terms-of-service violation](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-en.png)

[JA](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-jp.png)

See [Troubleshooting](/en/services/streaming-service/nyan-streaming/troubleshooting/) for the recovery steps for each restriction.

## Usage Policies

### Terms of Service

A terms violation may block an individual key, all keys in an organization or all keys in organizations owned by the affected user. There is no automatic expiry. Review the notice, correct the violation and [contact support](https://krnk.org/contact/).

[Nyan Streaming](https://nyst.live/terms/) / [Nyan Streaming Japan](https://jp.nyst.live/terms/) · abuse@krnk.org

### Content You Cannot Stream

- Copyrighted works you do not hold the necessary rights to stream
- Illegal content
- Malicious content

On Nyan Streaming, you may stream a copyrighted work only if you personally hold the necessary rights. See the terms of each service for details.

### Applying to Use Music

Coverage and reporting differ between services. See [Music Reports](/en/services/streaming-service/nyan-streaming/dashboard/music-reports/).

## Related Pages

- [Choosing a Node](/en/services/streaming-service/nyan-streaming/nodes/)
- [Getting Started](/en/services/streaming-service/nyan-streaming/getting-started/)
- [Feature Overview and Supported Protocols](/en/services/streaming-service/nyan-streaming/overview/)
- [Streaming Methods (Ingest)](/en/services/streaming-service/nyan-streaming/streaming-methods/)
- [Viewing Methods (Playback)](/en/services/streaming-service/nyan-streaming/viewing-methods/)
- [Using the Dashboard](/en/services/streaming-service/nyan-streaming/dashboard/)
- [Troubleshooting](/en/services/streaming-service/nyan-streaming/troubleshooting/)
- [Public API](/en/services/streaming-service/nyan-streaming/api/)
