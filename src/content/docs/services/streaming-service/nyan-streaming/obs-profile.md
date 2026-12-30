---
title: "低遅延OBSプロファイル"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 11
---

# OBS低遅延プロファイル

## 概要

本プロファイルは **れもん果汁 様**と**きょう 様** のご教授の元作成を行っています。
[BOOTH](https://lemonkaju.booth.pm/items/7497730) のプロファイルを元に、改変・再配布しております。
以下の説明はWindowsでの場合の対応となります。あらかじめご了承くださいませ。

## セットアップ

Windows で使うソフトウェアです。CoreAudio AAC を選ぶ場合は iTunes の案内も確認してください。

- [OBS Studio](https://obsproject.com/download)
- [iTunes](https://www.apple.com/itunes/download/win64)

## プロファイル

WebRTC で視聴する場合は、OBS の H.264 で **B フレームを 0、キーフレーム間隔を 1 秒**にします。映像 1,000～1,500 kbps を目安に始め、音声を含む入力合計を上限以内に収めます。

### CoreAudio AAC

- Nvidia: [CoreAudio AAC Nvidia プロファイルをダウンロード](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_coreaudio_aac.zip)
- Radeon: [CoreAudio AAC Radeon プロファイルをダウンロード](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_coreaudio_aac.zip)

### PCM

:::note
PCM 入力は RTSP では `pcm_s16be`（L16）、RTMP では `pcm_s16le` を使います。PCM をそのまま聴くには RTSP を使います。HLS・RTMP・SRT の視聴は AAC、WebRTC（WHEP）は Opus です。
:::

- Nvidia: [PCM（s16be）Nvidia プロファイルをダウンロード](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_lpcm.zip)
- Radeon: [PCM（s16be）Radeon プロファイルをダウンロード](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_lpcm.zip)

### WebRTC

- Nvidia: [WebRTC Nvidia プロファイルをダウンロード](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_webrtc.zip)
- Radeon: [WebRTC Radeon プロファイルをダウンロード](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_webrtc.zip)

## OBSでのプロファイルインポート

上記のプロファイルをダウンロードし、**解凍を行った後** にOBSのプロファイルからインポートを選択し、解凍したファイルを選択します。
すると、プロファイル一覧に表示されるはずです。

![import](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/import.webp)
