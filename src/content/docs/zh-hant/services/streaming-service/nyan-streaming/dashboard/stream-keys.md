---
title: "推流金鑰與節目播出"
description: "建立推流金鑰、連線 URL、錄製、轉推、音效和節目播出的操作"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 1
---

:::note
**Nyan Streaming Japan 不支援直播錄製和檔案上傳功能。** 本頁關於錄製和媒體的說明適用於支援這些功能的 Nyan Streaming 服務。
:::

**推流金鑰**用於建立、輪換和刪除推流憑據，以及查看可提供給觀眾的 URL。

![推流金鑰清單和頻道訊號來源選單](/images/nyan-streaming/dashboard/stream-keys.png)

:::note
本頁截圖使用日文介面。
:::

## 建立金鑰

1. 擁有者或副主持人選擇 **推流金鑰 → 新的金鑰**。
2. 在 **說明** 中填寫便於辨識的名稱。方案依組織設定。
3. 如有需要，在 **連線設定（選用）** 中指定觀看金鑰、節點和區域，然後按下 **建立**。
4. 開啟金鑰，選擇 **開始直播 → OBS**。

在 **直播準備** 分別複製 OBS 所需的 **伺服器 URL** 和推流金鑰。觀看 URL 優先顯示 RTSPT，無法使用時顯示 HLS 或 WebRTC。

![金鑰詳細資料上方的直播準備和開始直播分頁的 OBS 設定](/images/nyan-streaming/dashboard/stream-key-detail.png)

觀看金鑰留空時會隨機生成。如需自訂值，請使用英文字母、數字、連字號（`-`）和底線（`_`）。接入機密值始終隨機生成。

服務和連線位址請參閱[選擇服務與節點](/zh-hant/services/streaming-service/nyan-streaming/nodes/)。

:::caution
若推流金鑰外洩，請按下 **重新產生** 並更新推流軟體中的金鑰。RTSP 與 SRT 推流 URL 也要重新複製。
:::

## 推流與觀看地址

在 **直播準備** 選擇 **其他地區和協定**，即可前往 **開始直播 → OBS** 下的 **串流伺服器**。選取節點和可用區域，再切換推流協定。推流和觀看 URL 的主機名稱可能不同，請分別複製。

| 用途 | 顯示內容 |
| --- | --- |
| [開始直播](/zh-hant/services/streaming-service/nyan-streaming/streaming-methods/) | RTMP / RTSP / SRT / WHIP |
| [觀看 URL](/zh-hant/services/streaming-service/nyan-streaming/viewing-methods/) | HLS / WebRTC (WHEP) / RTSP / RTSPT / RTMP / SRT |
| **目前配額** | 組織的同時觀看人數與總輸入位元率、每把金鑰的轉推目的地數及儲存配額 |

在頁面上選擇節點並不會固定推流目標。實際連線目標由輸入 OBS 或播放器的 URL 決定。

![串流伺服器的協定選單、觀看 URL 和目前配額](/images/nyan-streaming/dashboard/stream-key-addresses.png)

在一般版截圖範例中，OBS 推流位址為 `rtmp://ingress.nyst.live/live`，觀看主機為 `stream.nyst.live`。畫面只列出可用的協定。

截圖為 Enterprise 組織的範例。請查看自己組織的 **目前配額**。

## 金鑰詳情分頁

| 分頁 | 內容 |
| --- | --- |
| **開始直播** | OBS / 瀏覽器推流 (WHIP) |
| **觀看** | WebRTC (WHEP) / HLS / MoQ（測試版） |
| **分析** | 依金鑰和節點查看觀看人數與位元率 |
| **錄製內容** | Nyan Streaming · [錄影](/zh-hant/services/streaming-service/nyan-streaming/dashboard/archives/) |
| **進階設定** | 轉推 / 音訊效果 / HLS 設定（核准後） |

![觀看分頁中的 WebRTC、HLS 和 MoQ（測試版）播放選項](/images/nyan-streaming/dashboard/stream-key-watch.png)

### 進階設定 → 轉推

按 **新增目的地**，輸入外部 RTMP 目的地名稱和 URL，開啟 **轉送設定**。使用此金鑰推流時，系統會自動轉送至已啟用的目的地。

![新增轉推目的地按鈕和轉送設定開關](/images/nyan-streaming/dashboard/stream-key-restream.png)

### 進階設定 → 音訊效果

調整 EQ、殘響、自動音量、壓縮器、限制器和上混。直播中操作請參閱[直播調音台](/zh-hant/services/streaming-service/nyan-streaming/live-mixer/)。

在 **我的預設** 中為目前的設定命名並儲存，之後即可載入。

![音訊效果的我的預設、前級放大器和等化器](/images/nyan-streaming/dashboard/stream-key-audio.png)

### HLS 設定

付費方案的擁有者或副主持人可在 **設定 → 一般 → 申請使用 HLS 設定** 提出申請。核准後才會顯示 **進階設定 → HLS 設定**。可設定區段長度、播放清單的區段數與起播位置。留空使用預設值，下次開始 HLS 直播時生效。

## 節目播出（頻道）

Pro 和 Enterprise 啟用頻道功能後，可在維持組織共用 URL 不變的情況下切換直播來源金鑰。儲存空間配額明確設為 0 的組織無法使用。

- 選擇金鑰，或選擇**停止播出**。
- 在新影片的關鍵影格處切換。
- 切換前後請使用相同的解析度、影格率、編解碼器和音訊設定。

## 金鑰被暫停時

請在清單查看原因。可自動解除的限制會顯示解除時間。[疑難排解](/zh-hant/services/streaming-service/nyan-streaming/troubleshooting/)

## 相關頁面

- [推流方式](/zh-hant/services/streaming-service/nyan-streaming/streaming-methods/)
- [觀看方式](/zh-hant/services/streaming-service/nyan-streaming/viewing-methods/)
- [支援的編解碼器](/zh-hant/services/streaming-service/nyan-streaming/codecs/)
- [方案與限制](/zh-hant/services/streaming-service/nyan-streaming/plans-and-limits/)
