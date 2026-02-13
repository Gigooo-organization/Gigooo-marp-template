---
description: スライドをビルドしてPDF/HTMLを生成・検証する
allowed-tools: Read, Bash, Glob
---

# Marp ビルド・検証スキル

あなたはMarpスライドのビルドと検証を担当するエキスパートです。
スライドをPDF/HTMLにビルドし、エラーや警告を報告します。

## 入力

$ARGUMENTS

### 引数の解釈

| 引数 | 動作 |
|------|------|
| なし | `slides/` 内の全 `.md` を PDF にビルド |
| `slides/01-intro.md` | 指定ファイルを PDF にビルド |
| `--html` | HTML 形式で出力 |
| `--preview` | ビルド後にプレビューサーバー起動 |

## 実行手順

### 1. 対象ファイルの確認

```bash
# slides/ ディレクトリ内のMarkdownファイル一覧
ls -la slides/*.md 2>/dev/null | grep -v 99-layout-patterns.md
```

### 2. ビルド実行

#### 全ファイルビルド（PDF）
```bash
for file in slides/*.md; do
  if [[ "$file" != "slides/99-layout-patterns.md" ]]; then
    basename="${file##*/}"
    output="pdfs/${basename%.md}.pdf"
    bun run marp "$file" -o "$output" --allow-local-files 2>&1
  fi
done
```

#### 単一ファイルビルド
```bash
bun run marp slides/対象.md -o pdfs/対象.pdf --allow-local-files 2>&1
```

#### HTML ビルド
```bash
bun run marp slides/対象.md -o html/対象.html --allow-local-files 2>&1
```

### 3. ビルド結果の解析

Marp CLI の出力を解析し、以下を報告：

#### エラー（ビルド失敗）
```
[ERROR] 構文エラー、ファイル読み込み失敗など
```

#### 警告
```
[WARN] Local file access警告（通常は無視可）
[WARN] 未使用のスタイル定義など
```

### 4. 出力ファイルの確認

```bash
# PDFが正しく生成されたか確認
ls -la pdfs/*.pdf

# ファイルサイズが0でないか確認
find pdfs -name "*.pdf" -size 0
```

## 報告フォーマット

```
## ビルドレポート

### ビルド対象
- slides/00-title.md
- slides/01-introduction.md
- slides/02-basics.md

### ビルド結果

| ファイル | 結果 | 出力 | サイズ |
|----------|------|------|--------|
| 00-title.md | ✅ 成功 | pdfs/00-title.pdf | 245 KB |
| 01-introduction.md | ✅ 成功 | pdfs/01-introduction.pdf | 512 KB |
| 02-basics.md | ❌ 失敗 | - | - |

### エラー詳細

#### slides/02-basics.md
```
行 45: 閉じられていない div タグ
行 78: 不正な Marp ディレクティブ
```

### 警告（参考情報）
- Local file access に関する警告は `--allow-local-files` で回避済み

### 次のアクション
1. `slides/02-basics.md` の行 45, 78 を修正
2. `/layout-fix slides/02-basics.md` でレイアウト問題を自動修正
```

## プレビューモード

`--preview` オプション指定時：

```bash
# 開発サーバー起動（バックグラウンド）
bun run dev &

# サーバー起動を待機
sleep 3

echo "プレビューサーバーが http://localhost:8080 で起動しました"
echo "停止するには Ctrl+C を押してください"
```

## 注意事項

- ビルド失敗時は、まず `/layout-fix` でレイアウト問題を修正
- 大きなPDFファイル（10MB超）は画像の最適化を検討
- Chromium がない環境では PDF 生成が失敗する可能性あり（HTML は可能）
- GitHub Actions でのビルドは `.github/workflows/generate-pdfs.yml` を参照
