---
title: "미디어"
description: "CDN 미디어 업로드, 재생, 이름 변경, 삭제와 조직 스토리지 확인"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 3
---

:::note
**Nyan Streaming Japan에서는 방송 녹화와 파일 업로드 기능를 이용할 수 없습니다.** 이 페이지의 녹화 및 미디어 설명은 이를 지원하는 Nyan Streaming 기능에 관한 것입니다.
:::

**미디어**에서는 동영상, 이미지, 기타 파일을 업로드해 CDN으로 배포할 수 있습니다. 녹화와 직접 업로드는 같은 조직 스토리지를 사용합니다.

![조직 저장 공간 사용량과 내역, 업로드 영역 및 업로드한 미디어](/images/nyan-streaming/dashboard/media.png)

:::note
이 페이지의 화면은 일본어로 표시되어 있습니다.
:::

## 조직 스토리지

**조직 스토리지**에서 사용량, 남은 용량과 녹화 및 미디어별 사용량을 확인하세요. 화면은 Enterprise 조직의 예시이며 실제 용량은 계약에 따라 다릅니다.

파일이 10 GB 이하여도 녹화를 포함한 합계가 상한을 넘으면 업로드할 수 없습니다. 불필요한 파일을 정리하거나 [용량을 추가](/ko/services/streaming-service/nyan-streaming/plans-and-limits/)하세요.

## 파일 업로드

1. 업로드 영역을 클릭하거나 파일을 드래그 앤드 드롭합니다.
2. 전송이 100%가 된 뒤에도 저장이 끝날 때까지 화면을 열어 두세요.
3. 목록에서 이름, 종류, 크기, 상태를 확인합니다.

파일당 한도는 **10GB**입니다. 동영상은 처리 중에 바로 재생되지 않을 수 있습니다. **실패**로 표시되면 파일 크기와 연결 상태를 확인한 뒤 다시 시도하세요.

## 업로드 후 조작

- 동영상은 재생 버튼으로 확인할 수 있습니다.
- 이름 변경 시 확장자는 유지되고 기본 이름만 바뀝니다.
- 이름에는 영문자, 숫자, 하이픈(`-`), 밑줄(`_`)만 사용할 수 있습니다. 공백, 한글·일본어, 기타 기호는 사용할 수 없습니다.
- 필요 없는 파일은 삭제할 수 있습니다.

:::caution
미디어 이름을 바꾸면 파일 URL도 바뀌어 이전 URL은 무효가 됩니다. 기존 URL을 사용한 웹사이트, 공지, 플레이어도 모두 갱신하세요.
:::

:::caution
삭제는 되돌릴 수 없습니다. URL이 더 이상 사용되지 않는지 확인한 뒤 삭제하세요.
:::

## 관련 페이지

- [녹화](/ko/services/streaming-service/nyan-streaming/dashboard/archives/)
- [요금제·제한·정책](/ko/services/streaming-service/nyan-streaming/plans-and-limits/)
- [비디오 플레이어 설정](/ko/services/streaming-service/nyan-streaming/video-player-settings/)
