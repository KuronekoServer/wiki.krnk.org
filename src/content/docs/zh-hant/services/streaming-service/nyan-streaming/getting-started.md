---
title: "入門指南"
description: "從選擇節點和推流金鑰，到透過 OBS 推流並在瀏覽器及 VRChat 中檢查播放"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 2
---

:::note
**Nyan Streaming Japan 不支援直播錄製和檔案上傳功能。** 本頁關於錄製和媒體的說明適用於支援這些功能的 Nyan Streaming 服務。
:::

:::note
Nyan Streaming 免費伺服器 `free.nyst.live` 無須註冊控制台即可使用。Nyan Streaming 使用 [dash.nyst.live](https://dash.nyst.live/)，Nyan Streaming Japan 使用 [dash.jp.nyst.live](https://dash.jp.nyst.live/)。請確認適用於所用服務和合約的串流與觀看 URL。
:::

# 入門指南

本頁依次說明如何在 Nyan Streaming 控制台中建立推流金鑰、從 OBS Studio 推流，以及實際檢查播放效果。

## 事先準備

- [dash.nyst.live](https://dash.nyst.live/) / [dash.jp.nyst.live](https://dash.jp.nyst.live/)
- OBS Studio 等支援使用 H.264 / AAC 進行 RTMP 推流的軟體
- 用於管理直播的組織（團隊）

首次登入出現 **同意服務條款** 時，請閱讀服務條款和隱私權政策，勾選後按下 **同意並繼續**。拒絕將登出。條款更新後可能需要再次同意。

登入後，請透過左上角的團隊切換選單選擇要操作的組織。方案上限、推流金鑰、觀看 URL 和錄製等均按組織管理。

## 1. 建立推流金鑰

1. 擁有者或副主持人選擇 **推流金鑰 → 新的金鑰**。
2. 在 **說明** 中填寫便於辨識的名稱。方案依組織設定。
3. 如有需要，在 **連線設定（選用）** 中指定觀看金鑰、節點和區域，然後按下 **建立**。
4. 開啟金鑰，選擇 **開始直播 → OBS**。

:::note
**推流金鑰（機密值）**與觀看 URL 中的**觀看金鑰**不同。只向觀眾分享觀看 URL。
:::

## 2. 確認推流目標

### 如何選擇節點

在 **直播準備** 分別複製 OBS 所需的 **伺服器 URL** 和推流金鑰。觀看 URL 優先顯示 RTSPT，無法使用時顯示 HLS 或 WebRTC。

| OBS 項目 | 從控制台複製的值 |
| --- | --- |
| 伺服器 | RTMP 推流（接入）URL |
| 推流金鑰 | 推流金鑰／機密值 |

:::caution
請像保護密碼一樣保護推流金鑰。不要發送給第三方，也不要讓其出現在直播畫面或螢幕截圖中。如發生洩漏，請從控制台重新生成。
:::

## 3. 設定 OBS Studio

打開 OBS Studio 的**設定 → 直播**，按以下方式設定。

| 項目 | 設定 |
| --- | --- |
| 服務 | 自訂 |
| 伺服器 | 控制台的 RTMP URL |
| 推流金鑰 | 控制台中的推流機密值 |
| 影片編碼器 | H.264（AVC） |
| 音訊編碼器 | AAC |
| 位元率控制 | 推薦 CBR |
| 影片位元率 | 初始建議 1,000～1,500 kbps，並保證組織合計不超過方案上限 |
| 關鍵影格間隔 | 推薦 1 秒 |

使用 WebRTC 觀看時，將 B 影格設為 0。

:::caution
輸入位元率上限按**組織內所有同時直播的流的合計**計算，而不是按單個直播計算。多路推流時，請確保合計不超過上限。
:::

## 4. 開始推流並檢查

1. 在 OBS Studio 中點擊**開始直播**。
2. 在控制面板中確認該金鑰顯示輸入位元率。
3. 在 **觀看 → WebRTC / HLS / MoQ（測試版）** 中檢查畫面和聲音。
4. 在 VRChat 中使用 **其他地區和協定** 的 RTSPT（PC）或 RTSP（Quest）觀看 URL。

優先考慮低延遲時適合使用 RTSP 或 WebRTC (WHEP)，優先考慮瀏覽器兼容性時適合使用 HLS。VRChat 各播放器的設定請參閱[影片播放器設定與檢查](/zh-hant/services/streaming-service/nyan-streaming/video-player-settings/)。

## 5. 結束直播

在 OBS 中停止推流，確認輸入已停止。若啟用了錄製，請在處理完成後開啟 **錄影**。

## 僅使用瀏覽器推流

在 **開始直播 → 瀏覽器推流** 中允許使用麥克風和攝影機或分享畫面，透過 WHIP 推流。

## 遇到問題時

無法開始推流、沒有影片或音訊，或直播中途切換到限制畫面時，請參閱[故障排除](/zh-hant/services/streaming-service/nyan-streaming/troubleshooting/)。

## 相關頁面

- [如何選擇節點](/zh-hant/services/streaming-service/nyan-streaming/nodes/)
- [推流方式（接入）](/zh-hant/services/streaming-service/nyan-streaming/streaming-methods/)
- [觀看方式（播放）](/zh-hant/services/streaming-service/nyan-streaming/viewing-methods/)
- [方案、限制與政策](/zh-hant/services/streaming-service/nyan-streaming/plans-and-limits/)
- [控制台使用指南](/zh-hant/services/streaming-service/nyan-streaming/dashboard/)
