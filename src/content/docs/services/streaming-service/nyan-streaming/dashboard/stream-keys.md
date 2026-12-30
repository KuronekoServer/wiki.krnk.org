---
title: "ストリームキーと番組送出"
description: "ストリームキーの作成、接続 URL、録画・再配信・音声効果、番組送出の操作"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 1
---

:::note
**Nyan Streaming Japan では、配信の録画とファイルのアップロード機能を利用できません。** このページの録画・メディア関連の説明は、対応する Nyan Streaming の機能についてのものです。
:::

**ストリームキー**では、配信に使う認証情報の作成・ローテーション・削除と、視聴者へ渡す URL の確認を行います。

![ストリームキー一覧と番組送出の切り替え欄](/images/nyan-streaming/dashboard/stream-keys.png)

## キーを作成する

1. オーナーまたはサブオーナーが **ストリームキー → 新しいキー** を選びます。
2. **説明** に識別用の名前を入力します。プランは組織単位です。
3. 必要なら **接続設定（任意）** で視聴キーやノード、リージョンを指定し、**作成** を押します。
4. キーを開き、**配信する → OBS** を選びます。

**配信の準備** から OBS 用の **サーバー URL** と **ストリームキー** を別々にコピーします。視聴 URL は RTSPT が優先され、利用できなければ HLS または WebRTC が表示されます。

![キー詳細上部の配信の準備と配信するタブの OBS 設定](/images/nyan-streaming/dashboard/stream-key-detail.png)

視聴キーを空欄にするとランダム生成されます。独自の値を付ける場合は、英数字・ハイフン（`-`）・アンダースコア（`_`）を使用します。取り込み用シークレットは常にランダム生成されます。

サービスと接続先は[ノードの選び方](/services/streaming-service/nyan-streaming/nodes/)を確認してください。

:::caution
配信用シークレットが漏れた場合は **再生成** を選び、新しいキーを配信ソフトに設定します。RTSP・SRT は配信 URL もコピーし直します。
:::

## 配信・視聴アドレス

**配信の準備 → ほかの地域・プロトコル** を押すと **配信する → OBS** の **配信サーバー** に移動します。ノードと利用できる地域を選び、配信方式を切り替えます。配信と視聴でホスト名が異なることがあるため、それぞれの URL をコピーしてください。

| 用途 | 表示されるもの                                                         |
| ---- | ---------------------------------------------------------------------- |
| [配信する](/services/streaming-service/nyan-streaming/streaming-methods/) | RTMP / RTSP / SRT / WHIP |
| [視聴URL](/services/streaming-service/nyan-streaming/viewing-methods/) | HLS / WebRTC (WHEP) / RTSP / RTSPT / RTMP / SRT |
| **現在の配信上限** | 組織合計の同時視聴者数と入力ビットレート、キーごとの再配信先数、ストレージ割り当て |

画面上でノードを選んでも配信先へ固定されるわけではありません。実際の接続先は、OBS やプレイヤーへ入力した URL で決まります。

![配信サーバーの方式選択、視聴 URL と現在の配信上限](/images/nyan-streaming/dashboard/stream-key-addresses.png)

画像の通常版の例では、OBS の配信先は `rtmp://ingress.nyst.live/live`、視聴用のホストは `stream.nyst.live` です。利用できる方式だけが表示されます。

画像は Enterprise 組織の例です。上限は自分の組織の **現在の配信上限** で確認してください。

## キー詳細のタブ

| タブ             | 内容                                         |
| ---------------- | -------------------------------------------- |
| **配信する** | OBS / ブラウザ配信 (WHIP) |
| **視聴** | WebRTC (WHEP) / HLS / MoQ（ベータ） |
| **統計** | キー全体・ノード別の視聴者数とビットレート |
| **録画** | Nyan Streaming · [録画](/services/streaming-service/nyan-streaming/dashboard/archives/) |
| **詳細設定** | 再配信 / 音声エフェクト / HLS 設定（承認後） |

![視聴タブで WebRTC、HLS、MoQ（ベータ）を切り替える画面](/images/nyan-streaming/dashboard/stream-key-watch.png)

### 詳細設定 → 再配信

**配信先を追加** で外部 RTMP 配信先の名前と URL を登録し、**転送設定** をオンにします。このキーで配信すると、転送が有効な配信先に自動で送られます。

![再配信先の追加ボタンと転送設定のスイッチ](/images/nyan-streaming/dashboard/stream-key-restream.png)

### 詳細設定 → 音声エフェクト

EQ・リバーブ・自動音量・コンプレッサー・リミッター・アップミックスを調整します。配信中の操作は [ライブミキサー](/services/streaming-service/nyan-streaming/live-mixer/) を参照してください。

**マイプリセット** で現在の設定に名前を付けて保存し、あとで読み込めます。

![音声エフェクトのマイプリセット、プリアンプ、イコライザー](/images/nyan-streaming/dashboard/stream-key-audio.png)

### HLS 設定

有料プランのオーナーまたはサブオーナーが **設定 → 一般 → HLS 設定の利用を申請** から申請します。承認後に **詳細設定 → HLS 設定** が表示されます。セグメント長、一覧のセグメント数、再生開始位置を指定します。空欄は既定値です。次の HLS 配信から反映されます。

## 番組送出 (チャンネル)

Pro・Enterprise で番組送出が有効な場合、組織共通の URL を変えずに送出元のキーを切り替えられます。保存容量が明示的に 0 に設定された組織では利用できません。

- キーを選択するか、**送出停止**にします。
- 新しい映像のキーフレームで切り替わります。
- 切り替え前後は同じ解像度・フレームレート・コーデック・音声設定を使用してください。

## キーが一時停止された場合

一覧で理由を確認します。自動解除の対象には解除予定時刻が表示されます。[解除方法](/services/streaming-service/nyan-streaming/troubleshooting/)

## 関連ページ

- [配信方法](/services/streaming-service/nyan-streaming/streaming-methods/)
- [視聴方法](/services/streaming-service/nyan-streaming/viewing-methods/)
- [対応コーデック](/services/streaming-service/nyan-streaming/codecs/)
- [プラン・制限](/services/streaming-service/nyan-streaming/plans-and-limits/)
