# wiki.krnk.org

KuronekoServer の公式ドキュメント [wiki.krnk.org](https://wiki.krnk.org) のソースです。
[Astro Starlight](https://starlight.astro.build/) で静的サイトを生成し、[BunnyCDN](https://bunny.net?ref=hhdqsy3idp)を通じて配信しています。
文章の訂正・追記・翻訳などは Pull Request をお願いいたします 🙏

---

## コンテンツの構成

通常の記事は **Markdown (`.md`)** で管理しています。

```
src/content/docs/
├─ index.md                  … 日本語 (既定言語・URL は接頭辞なし)
├─ what-is-kuronekoserver.md
├─ services/ …
├─ en/                       … English  (/en/...)
├─ ko/                       … 한국어   (/ko/...)
├─ zh-hans/                  … 简体中文 (/zh-hans/...)
└─ zh-hant/                  … 繁體中文 (/zh-hant/...)
```

- 既定言語は **日本語**で、`src/content/docs/` 直下がそのまま日本語ページになります。
- `en/` `ko/` `zh-hans/` `zh-hant/` に同じ相対パスでファイルを置くと、その言語版になります。
- **未翻訳のページは自動的に日本語へフォールバック**します（ページが無くてもリンク切れになりません）。

### ページの追加・編集
1. 対象言語のフォルダに `.md` を追加（例: `src/content/docs/services/foo.md`）。
2. 先頭の frontmatter に最低限 `title` を書きます。

```markdown
---
title: ページタイトル
description: 任意の説明 (省略可)
---

本文…
```

### 記法メモ（Wiki.js からの変更点）
| 用途 | Wiki.js | Starlight (本リポジトリ) |
| --- | --- | --- |
| 情報 | `> ...` + `{.is-info}` | `:::note` … `:::` |
| 成功 | `{.is-success}` | `:::tip` |
| 注意 | `{.is-warning}` | `:::caution` |
| 警告 | `{.is-danger}` | `:::danger` |
| 図   | ` ```mermaid ` | ` ```mermaid `（そのまま利用可） |

内部リンクはロケール接頭辞つきの絶対パス・末尾スラッシュで書きます
（例: `/services/discordbot/tts-bot/payment/`、英語版は `/en/...`）。

---

## ローカル開発

```bash
npm install
npm run dev       # http://localhost:4321 で確認
npm run build     # dist/ に静的ビルド
npm run preview   # ビルド結果をプレビュー
npm run check:i18n # 各言語のページ欠落・余剰を検証（残っている日本語は音声例なども含めて報告）
npm run check:links # 5言語のWiki内部リンクを検証
```

Uptime の API リファレンスは `src/data/uptime-openapi.yaml` から5言語分を生成します。
仕様を更新するときは `npm run sync:uptime-api` を実行します。

---

## AI向けの静的ファイルとローカルMCP

`npm run build` で公開記事を言語別に書き出します。下書き、検索対象外の記事、未翻訳のフォールバックは含めません。
日本語はルート、他の言語は `/en/`、`/ko/`、`/zh-hans/`、`/zh-hant/` 以下に生成します。
`scripts/build-docs.mjs` は、CDN が文字コード指定を省略しても判別できるよう、TXT と Markdown を UTF-8（BOM 付き）で出力します。`docs.json` は BOM なしの UTF-8 です。

| ファイル | 内容 |
| --- | --- |
| `llms.txt` | 記事の一覧と各Markdownへのリンク |
| `llms-full.txt` | その言語の全記事 |
| `docs.json` | ローカルMCP用のタイトル・URLパス・本文 |
| 各記事のURL末尾に `index.md` を付けたもの | 記事単体のMarkdown |

### 公開後の接続方法

Node.js 22.12 以上と npm があるPCで、stdio対応のMCPクライアントに次の設定を追加します。
初回起動時に `npx` がWikiからパッケージを、npmレジストリから依存関係を取得します。

```json
{
  "mcpServers": {
    "krnk-wiki": {
      "command": "npx",
      "args": ["--yes", "https://wiki.krnk.org/krnk-wiki-mcp-1.0.0.tgz"]
    }
  }
}
```

WikiはBunny CDNで静的ファイルだけを配信します。リモートMCP用の `/mcp` はありません。
MCPはPC上で言語ごとに `docs.json` を読み込み、5分間メモリに保持します。検索語はWikiに送信しません。

- `search_docs` は空白で区切ったすべての語を含む記事を検索します。
- `list_documents` は記事を一覧表示します。`prefix` でURLパスを絞り込めます。
- `get_document` は検索結果や一覧の `url` を指定して本文を取得します。

検索と一覧の `language` は `ja`（既定）、`en`、`ko`、`zh-hans`、`zh-hant` を指定できます。

### 公開前の動作確認

```bash
npm run build
npm ci --prefix mcp
node --test mcp/test.mjs
```

手元の `dist/` を参照する場合は、MCPクライアントの `command` を `node`、`args` を
`["/absolute/path/to/wiki.krnk.org/mcp/index.mjs", "--local"]` に変更します。
記事だけの変更は次のデプロイで反映されます。MCP本体の変更時は `mcp/package.json` のバージョンと配布URLを併せて更新してください。

---

## デプロイ

`master` への push で GitHub Actions が自動ビルド & デプロイします。
Bunny 側の初期設定や必要な Secrets は **[DEPLOY.md](DEPLOY.md)** を参照してください。
