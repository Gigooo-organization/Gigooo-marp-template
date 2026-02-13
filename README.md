# Gigooo Marp Template

GiGOOO Design System に準拠した [Marp](https://marp.app/) スライドテンプレートです。
グラデーションカラーを基調とした統一的なビジュアルで、高品質なプレゼンテーションを作成できます。

## 特徴

- **GiGOOO デザインシステム準拠** — Magenta / Orange / Gold のグラデーションパレット
- **豊富なレイアウトパターン** — 2カラム、3カラム、情報ボックスなどすぐに使えるコンポーネント
- **Twemoji 対応** — カスタムエンジンにより PDF/HTML で絵文字の表示が統一
- **GitHub Actions 連携** — push 時に自動で PDF を生成
- **Nix Flakes 対応** — 再現可能な開発環境をワンコマンドで構築

## 必要な環境

| ツール | バージョン | 備考 |
|--------|-----------|------|
| [Bun](https://bun.sh/) | 最新推奨 | パッケージマネージャー兼ランタイム |
| [Node.js](https://nodejs.org/) | 20 以上 | Marp CLI の依存 |
| Chrome / Chromium | — | PDF 生成に必要 |

> [Nix](https://nixos.org/) を使用している場合は `nix develop` で上記すべてが揃います。

## セットアップ

```bash
# リポジトリをクローン
git clone https://github.com/staticWagomU/Gigooo-marp-template.git
cd Gigooo-marp-template

# 依存関係をインストール
bun install
```

### Nix ユーザー向け

```bash
# direnv を使う場合（推奨）
direnv allow

# または手動で開発シェルに入る
nix develop
```

## 使い方

### 開発サーバー

```bash
# プレビューサーバーを起動（ブラウザでライブプレビュー）
bun run dev
```

### PDF ビルド

```bash
# 全スライドを PDF に変換
bun run build

# 特定ファイルのみビルド
bunx @marp-team/marp-cli slides/00-title.md \
  --theme-set themes/ --pdf -o pdfs/00-title.pdf
```

### HTML ビルド

```bash
bun run build:html
```

### Tailwind CSS

```bash
# ビルド
bun run tailwind:build

# ウォッチモード
bun run tailwind:watch
```

## スライドの作成

`slides/` ディレクトリに Markdown ファイルを追加します。

```markdown
---
marp: true
theme: gigooo-gradient
paginate: true
---

<!-- _class: lead -->

# スライドのタイトル

## サブタイトル

---

## 見出し

- ポイント 1
- ポイント 2
- ポイント 3
```

### 利用可能なコンポーネント

| コンポーネント | 説明 |
|---------------|------|
| `<div class="tip">` | ヒント・ベストプラクティス |
| `<div class="warning">` | 注意事項・よくあるミス |
| `<div class="success">` | 達成項目・完了事項 |
| `<div class="info">` | 補足情報・参考リンク |
| `<div class="columns">` | 2カラムレイアウト |
| `<div class="columns-3">` | 3カラムレイアウト |
| `<div class="card">` | カード |
| `<div class="stat">` | 統計表示 |
| `<span class="accent">` | オレンジ強調テキスト |

詳細は以下のドキュメントを参照してください:

- [`docs/style-guide.md`](docs/style-guide.md) — カラー、タイポグラフィ、コンポーネント定義
- [`slides/99-layout-patterns.md`](slides/99-layout-patterns.md) — 再利用可能なレイアウトパターン集

## ファイル構成

```
├── slides/                   # スライド本体（Markdown）
│   └── 99-layout-patterns.md # レイアウトパターン集（参照用）
├── themes/
│   └── gigooo-gradient.css   # Marp テーマ
├── docs/
│   └── style-guide.md        # スタイルガイド
├── pdfs/                     # 生成された PDF（Git 管理）
├── engine.mjs                # Twemoji 対応カスタムエンジン
├── .marprc.yml               # Marp CLI 設定
├── flake.nix                 # Nix 開発環境定義
└── package.json
```

## CI/CD

GitHub Actions により、`slides/` や `themes/` の変更が `main` ブランチに push されると自動で PDF が生成されます。
生成された PDF は Artifacts としてダウンロード可能で、`main` ブランチでは `pdfs/` ディレクトリに自動コミットされます。

## ライセンス

Private
