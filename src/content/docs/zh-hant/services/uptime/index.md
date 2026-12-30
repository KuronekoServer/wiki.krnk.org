---
title: KuronekoServer Uptime
description: 監控網站與伺服器，並接收故障通知。
---

KuronekoServer Uptime 監控網站與伺服器的運作狀態，並在發生故障或恢復時傳送通知。

[官方網站](https://uptime.krnk.org/) · [控制台](https://dash.uptime.krnk.org/) · [API 參考](/zh-hant/services/uptime/api/)

- **監控** — 透過 HTTP、TCP、DNS 和 Ping 檢查可用性，也可使用心跳監控排程工作，或透過代理程式監控伺服器。
- **通知** — 透過電子郵件、Discord、Slack 或 Webhook 等管道接收故障與恢復通知。
- **狀態頁面** — 向使用者公布服務運作狀態、事件與維護計畫。

## 建立 API 金鑰 <span id="api-key"></span>

1. 在控制台開啟對應的組織，進入 <strong lang="en">Organization → Developers → API keys</strong>。
2. 選擇 <strong lang="en">Create API key</strong>，輸入名稱，在 <strong lang="en">Scopes</strong> 中選擇所需權限，再選擇 <strong lang="en">Create</strong>。
3. 選擇 <strong lang="en">Copy API key</strong> 儲存金鑰。控制台只會顯示金鑰一次。
