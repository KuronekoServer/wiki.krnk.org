---
title: "Recordings"
description: "Search, play, share, download, rename, and delete cloud recordings"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 2
---

:::note
**Nyan Streaming Japan does not support stream recording or file uploads.** References to recordings and media on this page describe features available on supported Nyan Streaming plans.
:::

Use **Recordings** to find and play recordings for your organization.

![Recording count, total and average duration, and recording search box](/images/nyan-streaming/dashboard/archives.png)

:::note
The screenshots on this page show the Japanese interface.
:::

## Recording-compatible node

:::note
Use Nyan Streaming Standard, Pro or an Enterprise contract with recording. You need a recording-capable node and available storage.
:::

## Create a recording

1. Open the target key from **Stream Keys**.
2. **Recordings → Recording enabled**
3. Start streaming.
4. After the stream ends, wait for processing and check **Recordings**.

Recordings and [Media](/en/services/streaming-service/nyan-streaming/dashboard/media/) share the organization's [storage quota](/en/services/streaming-service/nyan-streaming/plans-and-limits/).

## Summary cards

| Item                 | Meaning                                          |
| -------------------- | ------------------------------------------------ |
| **Total recordings** | Number of recorded sessions |
| **Total duration**   | Combined duration of all recordings              |
| **Average duration** | Average recording duration per session           |

Filter by **All / Last 7 days / Last 30 days / Last 90 days**, or search by recording title or stream key name.

## Recording actions

The row menu can open a recording in a new tab, download it, copy its direct link, rename it, or delete it. Select multiple rows for bulk download or deletion. **Export all** saves the recording list for the selected period as JSON.

Renaming changes the display name and downloaded filename, but it does not change the direct URL.

:::caution
Deleted recordings cannot be restored. Download anything you need and verify the title and start time before deleting it.
:::

## If a recording is missing

- Confirm that recording was enabled on the stream key before publishing.
- Check that the node supports recording. Wait for processing to finish. For **Stopped early**, check why recording stopped and which portion is playable.
- Check pooled storage on [Media](/en/services/streaming-service/nyan-streaming/dashboard/media/) for a full quota.
- Confirm that the correct team is selected in the top-left team switcher.

## Related pages

- [Stream Keys](/en/services/streaming-service/nyan-streaming/dashboard/stream-keys/)
- [Media](/en/services/streaming-service/nyan-streaming/dashboard/media/)
- [Plans, Limits, and Policies](/en/services/streaming-service/nyan-streaming/plans-and-limits/)
