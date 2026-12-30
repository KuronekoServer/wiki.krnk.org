---
title: "低延迟 OBS 配置文件"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 11
---

# OBS 低延迟配置文件

## 概述

本配置文件在 **Lemon Kaju**和**Kyou**两位的指导下制作。
基于 [BOOTH](https://lemonkaju.booth.pm/items/7497730) 的配置文件进行了修改和再分发。
以下说明适用于 Windows，敬请知悉。

## 安装准备

在 Windows 上使用 OBS。选择 CoreAudio AAC 配置文件时，请同时查看 iTunes 下载说明。

- [OBS Studio](https://obsproject.com/download)
- [iTunes](https://www.apple.com/itunes/download/win64)

## 配置文件

使用 WebRTC 观看时，在 OBS 中选择 H.264，设置 **B 帧为 0、关键帧间隔为 1 秒**。视频可先用 1,000–1,500 kbps，包含音频的总输入码率须在上限以内。

### CoreAudio AAC

- Nvidia：[下载 CoreAudio AAC Nvidia 配置文件](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_coreaudio_aac.zip)
- Radeon：[下载 CoreAudio AAC Radeon 配置文件](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_coreaudio_aac.zip)

### PCM

:::note
RTSP 输入使用 `pcm_s16be`（L16），RTMP 输入使用 `pcm_s16le`。要收听 PCM，请用 RTSP。HLS、RTMP、SRT 播放使用 AAC，WebRTC（WHEP）使用 Opus。
:::

- Nvidia：[下载 PCM（s16be）Nvidia 配置文件](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_lpcm.zip)
- Radeon：[下载 PCM（s16be）Radeon 配置文件](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_lpcm.zip)

### WebRTC

- Nvidia：[下载 WebRTC Nvidia 配置文件](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_webrtc.zip)
- Radeon：[下载 WebRTC Radeon 配置文件](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_webrtc.zip)

## 在 OBS 中导入配置文件

下载上述配置文件并**解压后**，在 OBS 的配置文件菜单中选择导入，再选择解压后的文件。
导入后，配置文件应会显示在列表中。

![导入配置文件](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/import.webp)
