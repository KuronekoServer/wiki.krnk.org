---
title: "プラン・制限・ポリシー"
description: "プランの考え方、配信・視聴に関する制限、利用ポリシーの概要"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 7
---

:::note
**Nyan Streaming Japan では、配信の録画とファイルのアップロード機能を利用できません。** このページの録画・メディア関連の説明は、対応する Nyan Streaming の機能についてのものです。
:::

# プラン・制限・ポリシー

## プラン

料金・キー数・同時視聴者数・入力ビットレートは組織単位です。配信中の全キーを合計します。再配信先数はキーごと、保持期間は分析データの期間です。

| プラン | 月額 JPY | キー | 同時視聴 | kbps | 保存 GB | 再配信先 | 分析 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Free | 0 | 1 | 20 | 2,000 | 0 | 0 | 6 h |
| Standard | 660 | 3 | 100 | 4,000 | 10 | 1 | 30 d |
| Pro | 1,320 | 6 | 200 | 8,000 | 20 | 3 | 180 d |
| Enterprise | ※ | ※ | ※ | ※ | ※ | ※ | 365 d |

※ Enterprise は個別見積もり・契約値です。h は時間、d は日です。

- [Nyan Streaming](https://nyst.live/pricing/) は JPY・USD・EUR・KRW・TWD に対応します。組織の請求通貨は確定後に変更できません。録画とアップロードで容量を共有します。
- [Nyan Streaming Japan](https://jp.nyst.live/pricing/) の掲載プランは Standard・Pro・Enterprise で、JPY のみです。保存容量の欄は適用されません。

### プラン・アドオン

1. オーナーまたはサブオーナーが **設定 → 請求 → プラン・アドオン** を開きます。
2. Standard・Pro では **追加ビットレート（Standard 以上）** の数量を選びます。**500 kbps ごとに月額 550 JPY** で、審査はありません。
3. **変更を適用** を押し、金額を確認して支払いを確定します。カード未登録の場合は **カードを登録して続ける** から登録します。請求画面がない場合や Enterprise は[お問い合わせ](https://krnk.org/contact/)ください。

### Nyan Streaming の通貨別月額

| 月額 | JPY | USD | EUR | KRW | TWD |
| --- | ---: | ---: | ---: | ---: | ---: |
| Standard | 660 | 4.50 | 4.00 | 6,500 | 150 |
| Pro | 1,320 | 9.00 | 8.00 | 13,000 | 300 |
| +500 kbps | 550 | 3.75 | 3.30 | 5,400 | 125 |
| Pro · +1 キー | 330 | 2.25 | 2.00 | 3,250 | 75 |
| Standard / Pro · +5 GB | 330 | 2.25 | 2.00 | 3,250 | 75 |
| +50 視聴者 (Pro) | 550 | 3.75 | 3.30 | 5,400 | 125 |

## 配信・視聴に関する主な制限

### 24 時間の連続配信

制限が有効な通常ノードで配信が 24 時間続くと配信が切断され、**組織の全キー**が 3 時間停止します。解除は自動です。

18 時間の時点で事前通知の対象になります。長時間配信の通知を受けたら、終了時刻を確認して配信を止め、再開前に 3 時間以上休止してください。

### 入力ビットレート超過

組織の合計が上限を超えている間に 10 分連続で配信したキーが対象です。合計が収まるまで対象のうち開始が新しい順に切断し、各キーを 1 時間停止します。直近 30 日間に停止が 3 件に達すると、組織全体の配信が 24 時間停止します。停止したキーごとに 1 件と数え、制限は時間が来ると自動で解除されます。

### free.nyst.live

登録不要の無料サーバーは画面共有にも使うため、入力上限は **3,000 kbps** です。10 分連続で超過するとその配信名を 1 時間、24 時間連続配信すると 3 時間停止します。どちらも自動解除です。ダッシュボードの Free プランは **2,000 kbps** です。

## 制限中に視聴者へ表示される画面

通常ノードでは制限理由に応じた警告が表示されることがあります。解除予定はキー一覧で確認します。

### 24 時間以上の配信

![24時間以上の連続配信による制限画面](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/24h-en.png)

### ビットレート超過

![入力ビットレート上限の超過による制限画面](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/bitrate-en.png)

### その他の利用規約違反

![利用規約違反による制限画面](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-jp.png)

[EN](https://cdn.krnk.org/kuronekoserver/nyst/warning/tos-en.png)

各制限の解除手順は[トラブルシューティング](/services/streaming-service/nyan-streaming/troubleshooting/)をご覧ください。

## 利用ポリシー

### 利用規約

規約違反の停止対象は、指定されたキー、組織の全キー、または対象ユーザーがオーナーの組織の全キーです。自動解除はありません。通知の条項を確認し、違反内容を是正して[お問い合わせ](https://krnk.org/contact/)ください。

[Nyan Streaming](https://nyst.live/terms/) / [Nyan Streaming Japan](https://jp.nyst.live/terms/) · abuse@krnk.org

### 配信できないコンテンツ

- 配信に必要な権利を持っていない著作物
- 違法なコンテンツ
- 悪意のあるコンテンツ

Nyan Streaming で著作物を配信できるのは、配信する本人が必要な権利を持っている場合に限ります。詳しくは各サービスの利用規約をご確認ください。

### 楽曲利用の申請

通常版と Japan で対象曲・報告方法が異なります。[楽曲利用申請](/services/streaming-service/nyan-streaming/dashboard/music-reports/)をご確認ください。

## 関連ページ

- [ノードの選び方](/services/streaming-service/nyan-streaming/nodes/)
- [入門ガイド](/services/streaming-service/nyan-streaming/getting-started/)
- [機能概要・対応プロトコル](/services/streaming-service/nyan-streaming/overview/)
- [配信方法（取り込み）](/services/streaming-service/nyan-streaming/streaming-methods/)
- [視聴方法（再生）](/services/streaming-service/nyan-streaming/viewing-methods/)
- [ダッシュボードの使い方](/services/streaming-service/nyan-streaming/dashboard/)
- [トラブルシューティング](/services/streaming-service/nyan-streaming/troubleshooting/)
- [公開 API](/services/streaming-service/nyan-streaming/api/)
