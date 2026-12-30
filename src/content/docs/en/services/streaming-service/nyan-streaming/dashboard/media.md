---
title: "Media"
description: "Upload, play, rename, and delete CDN media and inspect organization storage"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 3
---

:::note
**Nyan Streaming Japan does not support stream recording or file uploads.** References to recordings and media on this page describe features available on supported Nyan Streaming plans.
:::

**Media** uploads videos, images, and other files for delivery through the CDN. Recordings and manual uploads share the same organization storage pool.

![Organization storage usage and breakdown, upload area and uploaded files](/images/nyan-streaming/dashboard/media.png)

:::note
The screenshots on this page show the Japanese interface.
:::

## Organization storage

Check **Organization storage** for usage, free space and the breakdown by recordings and media. The screenshot shows an Enterprise organization. Your storage allowance depends on your contract.

Even files of 10 GB or less cannot be uploaded if the total including recordings would exceed the quota. Remove unused files or [add storage](/en/services/streaming-service/nyan-streaming/plans-and-limits/).

## Upload a file

1. Click the upload area or drag and drop a file onto it.
2. Keep the page open after transfer reaches 100% until saving finishes.
3. Verify its name, type, size, and status in the list.

The per-file limit is **10 GB**. A video may not be playable while it is processing. If it becomes **Failed**, check its size and your connection before trying again.

## Actions after upload

- Play uploaded video from the action button.
- Rename only the base name; the extension is retained.
- Names may contain letters, numbers, hyphens (`-`), and underscores (`_`). Spaces, non-ASCII text, and other symbols are not allowed.
- Delete files that are no longer needed.

:::caution
Renaming media changes its URL and invalidates the previous URL. Update every website, announcement, or player that uses the old link.
:::

:::caution
Deletion cannot be undone. Make sure the URL is no longer in use before deleting a file.
:::

## Related pages

- [Recordings](/en/services/streaming-service/nyan-streaming/dashboard/archives/)
- [Plans, Limits, and Policies](/en/services/streaming-service/nyan-streaming/plans-and-limits/)
- [Video Player Settings](/en/services/streaming-service/nyan-streaming/video-player-settings/)
