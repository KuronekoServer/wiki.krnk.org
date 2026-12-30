---
title: "Live Mixer"
description: "Monitor audio, check levels and save live adjustments"
lastUpdated: 2026-12-31T00:00:00.000Z
---

Use **Live Mixer** to adjust audio for each stream key. All three roles (Owner, Sub-owner and Member) can save changes. An organization can open up to 4 mixer sessions at once.

![Live Mixer with a stream selector, input and output meters, preview and audio controls](/images/nyan-streaming/dashboard/mixer.png)

:::note
The screenshots on this page show the Japanese interface.
:::

You can save changes in **Audio controls** on the right while offline. Start streaming to check the video and audio.

## Select and monitor a stream

1. Select the organization and choose a key in **Live Mixer**. Check the live status, input bitrate and who else is working on that key.
2. In **Preview mode**, select **Video (WebRTC)** for video. To reduce bandwidth, switch to **Low bandwidth (keyframes only)** and choose a refresh interval.
3. Turn on **Audio monitor** and compare the left and right input and output peaks in dBFS. Lower the input volume or gain if the clip indicator lights up.

## Live adjustment mode

:::caution
Enabling this mode while live may briefly interrupt audio. Enable it and listen before going live.
:::

- Adjusting the preamp or an EQ knob enables EQ. Enable compression, automatic volume, limiting, reverb and upmixing as needed.
- Drag vertically or focus a knob and use the arrow keys or scroll wheel. Hold Shift for fine control. Double-click or press 0 to reset. Use Esc or **Undo** to cancel an edit in progress.
- Check the save status and how many nodes applied the change. If settings were only saved or live application is unconfirmed, check the [viewer audio](/en/services/streaming-service/nyan-streaming/viewing-methods/).
