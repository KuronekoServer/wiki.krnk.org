---
title: "低延遲 OBS 設定檔"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 11
---

# OBS 低延遲設定檔

## 概述

本設定檔在 **Lemon Kaju**和**Kyou**兩位的指導下製作。
基於 [BOOTH](https://lemonkaju.booth.pm/items/7497730) 的設定檔進行了修改和再分發。
以下說明適用於 Windows，敬請知悉。

## 安裝準備

在 Windows 上使用 OBS。選擇 CoreAudio AAC 設定檔時，也請查看 iTunes 下載說明。

- [OBS Studio](https://obsproject.com/download)
- [iTunes](https://www.apple.com/itunes/download/win64)

## 設定檔

使用 WebRTC 觀看時，在 OBS 中選擇 H.264，設定 **B 影格為 0、關鍵影格間隔為 1 秒**。影片可先用 1,000–1,500 kbps，包含音訊的總輸入位元率須在上限以內。

### CoreAudio AAC

- Nvidia：[下載 CoreAudio AAC Nvidia 設定檔](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_coreaudio_aac.zip)
- Radeon：[下載 CoreAudio AAC Radeon 設定檔](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_coreaudio_aac.zip)

### PCM

:::note
RTSP 輸入使用 `pcm_s16be`（L16），RTMP 輸入使用 `pcm_s16le`。要收聽 PCM，請用 RTSP。HLS、RTMP、SRT 播放使用 AAC，WebRTC（WHEP）使用 Opus。
:::

- Nvidia：[下載 PCM（s16be）Nvidia 設定檔](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_lpcm.zip)
- Radeon：[下載 PCM（s16be）Radeon 設定檔](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_lpcm.zip)

### WebRTC

- Nvidia：[下載 WebRTC Nvidia 設定檔](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_webrtc.zip)
- Radeon：[下載 WebRTC Radeon 設定檔](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_webrtc.zip)

## 在 OBS 中匯入設定檔

下載上述設定檔並**解壓後**，在 OBS 的設定檔選單中選擇匯入，再選擇解壓後的檔案。
匯入後，設定檔應會顯示在列表中。

![匯入設定檔](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/import.webp)
