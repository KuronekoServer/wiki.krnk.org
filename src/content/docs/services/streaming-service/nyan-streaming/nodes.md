---
title: "サービスとノードの選び方"
description: "Nyan Streaming と Nyan Streaming Japan の接続先と選び方"
lastUpdated: 2026-12-31T00:00:00.000Z
sidebar:
  order: 3
---

:::note
**Nyan Streaming Japan では、配信の録画とファイルのアップロード機能を利用できません。** このページの録画・メディア関連の説明は、対応する Nyan Streaming の機能についてのものです。
:::

# サービスとノードを選ぶ

[Nyan Streaming](https://nyst.live/) の Free は日本 1 拠点から配信し、海外からも視聴できます。Standard・Pro には日本 1 拠点とグローバル分散の選択肢があります。[Nyan Streaming Japan](https://jp.nyst.live/) は日本国内向けです。海外向け配信には Nyan Streaming を選びます。

以下は接続先の例です。サービス名だけで判断せず、視聴 URL に表示されたホスト名を確認してください。

| サービス | 接続先 | 用途・確認事項 |
| --- | --- | --- |
| Nyan Streaming の無料サーバー | `free.nyst.live` | 無料サーバー用。利用方法は公式サイトのツールを確認してください。 |
| Nyan Streaming の通常サーバー | `stream.nyst.live` | ダッシュボードに表示される配信・視聴 URL を使用します。 |
| Nyan Streaming の Enterprise ノード | カスタム | カスタム構成です。契約時の案内やダッシュボードでホスト名と利用条件を確認してください。 |
| Nyan Streaming Japan | `stream.jp.nyst.live` | 日本向けサービス。対象楽曲の利用条件と報告方法は公式サイトと楽曲利用申請を確認してください。 |

**ストリームキー → ほかの地域・プロトコル** で利用できる接続先を確認します。表示の絞り込みはブラウザに保存されます。接続先を変えるときは配信ソフトの URL を更新し、視聴 URL も確認してください。通常は同じキーで同時に配信できるのは 1 台です。複数ノード同時配信の許可がある組織は例外です。

VRChat での登録は視聴 URL のホスト名を使用します。カスタムノードでは表示された URL を確認してください。

## サーバー設置リージョンマップ

緑はオンライン、黄はメンテナンス中、赤はオフラインです。[稼働状況](/services/streaming-service/nyan-streaming/dashboard/servers/)も確認してください。

### Nyan Streaming

![Nyan Streaming サーバー設置リージョンマップ](https://api.nyst.live/api/v1/servers/map.svg)

### Nyan Streaming Japan

![Nyan Streaming Japan サーバー設置リージョンマップ](https://api.jp.nyst.live/api/v1/servers/map.svg)

- [Nyan Streaming](https://nyst.live/)
- [Nyan Streaming Japan](https://jp.nyst.live/)
- [VRChat](/services/streaming-service/nyan-streaming/vrchat-world-domains/)
