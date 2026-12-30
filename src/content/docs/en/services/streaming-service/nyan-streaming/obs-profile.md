---
title: "Low-Latency OBS Profile"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 11
---

# OBS Low-Latency Profile

## Overview

This profile was created with the guidance of **Lemon Kaju** and **Kyou**.
It is a modified and redistributed version based on the profile at [BOOTH](https://lemonkaju.booth.pm/items/7497730).
The following instructions are for Windows. Please note this in advance.

## Setup

Use OBS on Windows. For the CoreAudio AAC profile, also check the iTunes download page.

- [OBS Studio](https://obsproject.com/download)
- [iTunes](https://www.apple.com/itunes/download/win64)

## Profiles

For WebRTC playback, set H.264 in OBS to **0 B-frames and a 1-second keyframe interval**. Start with 1,000–1,500 kbps for video and keep total input, including audio, within the limit.

### CoreAudio AAC

- Nvidia: [Download the CoreAudio AAC Nvidia profile](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_coreaudio_aac.zip)
- Radeon: [Download the CoreAudio AAC Radeon profile](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_coreaudio_aac.zip)

### PCM

:::note
Use `pcm_s16be` (L16) for RTSP input and `pcm_s16le` for RTMP input. Use RTSP to listen in PCM. HLS, RTMP and SRT playback use AAC. WebRTC (WHEP) uses Opus.
:::

- Nvidia: [Download the PCM (s16be) Nvidia profile](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_lpcm.zip)
- Radeon: [Download the PCM (s16be) Radeon profile](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_lpcm.zip)

### WebRTC

- Nvidia: [Download the WebRTC Nvidia profile](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_webrtc.zip)
- Radeon: [Download the WebRTC Radeon profile](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_webrtc.zip)

## Importing the Profile in OBS

Download the profile above, and **after extracting it**, select Import from the OBS profile menu and choose the extracted file.
It should then appear in the profile list.

![import](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/import.webp)
