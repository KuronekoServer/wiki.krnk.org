---
title: "저지연 OBS 프로파일"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 11
---

# OBS 저지연 프로파일

## 개요

본 프로파일은 **Lemon Kaju 님**과 **Kyou 님**의 가르침을 바탕으로 제작되었습니다.
[BOOTH](https://lemonkaju.booth.pm/items/7497730) 의 프로파일을 기반으로 개조 및 재배포하고 있습니다.
아래 설명은 Windows에서의 경우에 대한 안내입니다. 미리 양해 부탁드립니다.

## 셋업

Windows에서 OBS를 사용합니다. CoreAudio AAC 프로필을 선택하면 iTunes 다운로드 안내도 확인하세요.

- [OBS Studio](https://obsproject.com/download)
- [iTunes](https://www.apple.com/itunes/download/win64)

## 프로파일

WebRTC로 시청할 때는 OBS의 H.264 설정에서 **B 프레임 0, 키프레임 간격 1초**로 지정하세요. 영상은 1,000–1,500 kbps로 시작하고 오디오를 포함한 총 입력량을 상한 이내로 유지하세요.

### CoreAudio AAC

- Nvidia: [CoreAudio AAC Nvidia 프로파일 다운로드](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_coreaudio_aac.zip)
- Radeon: [CoreAudio AAC Radeon 프로파일 다운로드](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_coreaudio_aac.zip)

### PCM

:::note
PCM 입력은 RTSP에서 `pcm_s16be`(L16), RTMP에서 `pcm_s16le`를 사용합니다. PCM으로 들으려면 RTSP를 사용하세요. HLS·RTMP·SRT 재생은 AAC, WebRTC(WHEP)는 Opus를 사용합니다.
:::

- Nvidia: [PCM(s16be) Nvidia 프로파일 다운로드](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_lpcm.zip)
- Radeon: [PCM(s16be) Radeon 프로파일 다운로드](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_lpcm.zip)

### WebRTC

- Nvidia: [WebRTC Nvidia 프로파일 다운로드](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_nvidia_webrtc.zip)
- Radeon: [WebRTC Radeon 프로파일 다운로드](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/nyst_radeon_webrtc.zip)

## OBS에서 프로파일 가져오기

위 프로파일을 다운로드하고 **압축을 해제한 후** OBS의 프로파일에서 가져오기를 선택하여 압축을 해제한 파일을 선택합니다.
그러면 프로파일 목록에 표시될 것입니다.

![import](https://cdn.krnk.org/kuronekoserver/wiki/nyst/obs-profile/import.webp)
