---
marp: true
theme: gigooo-gradient
paginate: true
---

<!-- _class: lead -->

# レイアウトパターン集

## GiGOOO Design System for Marp

---

# 目次

1. **タイトル・セクション** - lead、invert、章区切り
2. **進捗・構造** - アジェンダ、学習目標、まとめ
3. **テキスト・強調** - 見出し、リスト、アクセント
4. **概念説明** - 定義、キーコンセプト、比較
5. **演習・ハンズオン** - 演習問題、手順、回答、解答
6. **コード** - シンタックスハイライト、入出力例
7. **ボックス** - Tip、Warning、Info、Success
8. **データ表示** - テーブル、統計、KPI
9. **レイアウト** - 2カラム、3カラム、フロー
10. **インタラクション** - FAQ、投票、準備チェック
11. **締め** - Thank You、コンタクト情報

---

<!-- _class: lead -->

# 1. タイトル・セクション

---

# 見出しスタイル

## サブ見出し

### 小見出し

#### 補足見出し

本文テキストはこのように表示されます。

---

<!-- _class: lead invert -->

# ダークテーマスライド

## 反転カラーで強調

コントラストの高い背景で、特に重要なセクションを強調できます。

---

<!-- _class: lead -->

# Chapter 2

## プロンプトエンジニアリング

新しいセクションの開始を明示

---

<!-- _class: lead -->

# 2. 進捗・構造

---

# 本日のアジェンダ

1. AI入門 - 基礎知識
2. <span class="accent">**プロンプト設計**</span> ← 今ここ
3. ハンズオン演習
4. ベストプラクティス
5. Q&A・まとめ

---

# このセクションのゴール

<div class="success">
<strong>到達目標:</strong> 効果的なプロンプトを設計できるようになる
</div>

## 学ぶこと

- プロンプトの構造
- Few-shot の活用
- 出力形式の指定

---

# 本日のまとめ

今日学んだこと：

- <span class="check">AIの基本的な仕組み</span>
- <span class="check">プロンプトの5つの要素</span>
- <span class="check">Few-shotの使い方</span>
- <span class="check">出力形式の指定方法</span>

<div class="tip">
次回予告: 実践的なハンズオン演習
</div>

---

# チェックリスト風

<div class="success">完了: 環境構築</div>

<div class="success">完了: 基本概念の理解</div>

<div class="tip">進行中: 実践演習</div>

<div class="info">次回: 応用テクニック</div>

---

# タイムライン風

## プロジェクトスケジュール

**Week 1** — 基礎学習
<span class="accent">AI の基本概念とプロンプト設計</span>

**Week 2** — 実践演習
<span class="accent-magenta">ハンズオンで実際のタスクを実行</span>

**Week 3** — 応用開発
<span class="accent-gold">自分のプロジェクトへの適用</span>

---

<!-- _class: lead -->

# 3. テキスト・強調

---

# テキストスタイル

## 基本的なテキスト

通常のテキストはニュートラルカラーで表示されます。

**太字**は Orange で強調され、*イタリック*は Magenta で表示されます。

<span class="accent">アクセントテキスト</span>は明示的に強調したい場合に使用します。

<span class="accent-magenta">マゼンタアクセント</span>や<span class="accent-gold">ゴールドアクセント</span>も利用可能です。

<span class="highlight">ハイライト</span>は背景付きで強調できます。

---

# リストパターン（箇条書き）

## 箇条書き

- 項目1: 基本的な箇条書き
- 項目2: インデントも可能
  - サブ項目A
  - サブ項目B
- 項目3: マーカーカラーはOrange

---

# リストパターン（番号付き）

## 番号付きリスト

1. 最初のステップ
2. 次のステップ
3. 最後のステップ

---

<!-- _class: lead -->

# 4. 概念説明

---

# キーコンセプト強調

<div class="stat">
<div class="stat-number">5W1H</div>
<div class="stat-label">効果的な指示の要素</div>
</div>

**Who** / **What** / **When** / **Where** / **Why** / **How**

---

# 用語解説

<div class="card-gradient">

### LLM（Large Language Model）

大量のテキストデータで訓練された<span class="accent">大規模言語モデル</span>。
自然言語を理解し、人間のような文章を生成できる。

</div>

**関連用語**: GPT、Claude、Gemini

---

# 手法の比較

<div class="columns-3">
<div>

### Zero-shot

- 例示なし
- シンプル
- 精度は低め

</div>
<div>

### Few-shot

- 数例を提示
- バランス良好
- <span class="accent">推奨</span>

</div>
<div>

### Fine-tuning

- モデル調整
- 高精度
- コスト高

</div>
</div>

---

# よくある間違い

<div class="columns">
<div>

## NG例 ❌

```text
要約して
```

- 曖昧すぎる
- 長さ不明
- 形式不明

</div>
<div>

## OK例 ✅

```text
以下の文章を3行で要約してください
```

- 具体的
- 長さ指定
- 明確

</div>
</div>

---

# 比較レイアウト

<div class="columns">
<div>

## Before ❌

- 手動でのデータ処理
- 時間がかかる
- ミスが発生しやすい
- スケールしない

</div>
<div>

## After ✅

- AI による自動処理
- 高速な処理
- 一貫した品質
- 容易にスケール

</div>
</div>

---

<!-- _class: lead -->

# 5. 演習・ハンズオン

---

# 演習1: 基本操作

<div class="card-gradient">

### 課題

以下のコードを実行して結果を確認してください

</div>

```python
print("Hello, World!")
```

<div class="tip">
<strong>ヒント:</strong> エラーが出たらスペルを確認しましょう
</div>

---

# セットアップ手順

<div class="columns-3">
<div>

<div class="card">

### Step 1

1. ターミナルを開く
2. コマンドを入力

</div>

</div>
<div>

<div class="card-gradient">

### Step 2

1. 結果を確認
2. 次へ進む

</div>

</div>
<div>

<div class="card">

### Step 3

1. 完了を確認
2. 動作テスト

</div>

</div>
</div>

---

# 練習問題

以下のクエリを完成させてください：

```sql
-- 価格が1000円以上の商品を表示
SELECT * FROM products
WHERE ___;
```

<div class="info">
解答は次のスライドで確認できます
</div>

---

<!-- _class: invert -->

# 解答

```sql
SELECT * FROM products
WHERE price >= 1000;
```

<div class="success">
3件の商品が表示されます
</div>

---

<!-- _class: lead -->

# 6. コード

---

# インラインコード

変数名は `userName` のように表示されます。

コマンドは `npm install` と記述します。

ファイルパスは `/docs/ai-guide` のように表示されます。

---

# コードブロック（Python）

```python
def hello_world():
    """AI研修のサンプルコード"""
    message = "Hello, AI Training!"
    print(message)
    return True
```

---

# コードブロック（JavaScript）

```javascript
const greet = (name) => {
  console.log(`Welcome to AI Training, ${name}!`);
};
```

---

# 入出力例

<div class="columns">
<div>

### Input（プロンプト）

```text
以下の文章を
箇条書き3点で要約してください：

[文章...]
```

</div>
<div>

### Output（AI出力）

```text
• 主要ポイント1
• 主要ポイント2
• 主要ポイント3
```

</div>
</div>

---

<!-- _class: lead -->

# 7. ボックス

---

# ボックスコンポーネント（1/2）

<div class="tip">
<strong>Tip:</strong> これはヒントボックスです。ベストプラクティスやコツを伝える際に使用します。
</div>

<div class="warning">
<strong>Warning:</strong> これは警告ボックスです。注意事項やよくあるミスを伝える際に使用します。
</div>

---

# ボックスコンポーネント（2/2）

<div class="success">
<strong>Success:</strong> これは成功ボックスです。達成項目や完了事項を示す際に使用します。
</div>

<div class="info">
<strong>Info:</strong> これは情報ボックスです。補足情報や参考リンクを提供する際に使用します。
</div>

---

<!-- _class: lead -->

# 8. データ表示

---

# テーブル

## 基本テーブル

| 機能 | 説明 | 難易度 |
|------|------|--------|
| プロンプト設計 | 効果的な指示の作成 | ⭐⭐ |
| ファインチューニング | モデルのカスタマイズ | ⭐⭐⭐ |
| RAG構築 | 検索拡張生成の実装 | ⭐⭐⭐⭐ |

---

# 統計表示

<div class="columns-3">
<div class="stat">
<div class="stat-number">98%</div>
<div class="stat-label">達成率</div>
</div>
<div class="stat">
<div class="stat-number">1.5x</div>
<div class="stat-label">生産性向上</div>
</div>
<div class="stat">
<div class="stat-number">24h</div>
<div class="stat-label">学習時間</div>
</div>
</div>

---

# KPIダッシュボード

<div class="columns-3">
<div class="stat">
<div class="stat-number">40%</div>
<div class="stat-label">作業時間削減</div>
</div>
<div class="stat">
<div class="stat-number">3x</div>
<div class="stat-label">処理速度向上</div>
</div>
<div class="stat">
<div class="stat-number">98%</div>
<div class="stat-label">精度維持</div>
</div>
</div>

<div class="info">
※ 社内パイロットプロジェクトの結果
</div>

---

<!-- _class: lead -->

# 9. レイアウト

---

# 2カラムレイアウト

<div class="columns">
<div>

## 左カラム

- 説明テキスト
- 箇条書き
- 概念の説明

プレーンテキストも配置可能です。

</div>
<div>

## 右カラム

```python
# コード例
def example():
    return "右側にコード"
```

画像や図も配置できます。

</div>
</div>

---

# 3カラムレイアウト

<div class="columns-3">
<div>

### ステップ 1

準備段階の説明をここに記載します。

</div>
<div>

### ステップ 2

実行段階の説明をここに記載します。

</div>
<div>

### ステップ 3

完了段階の説明をここに記載します。

</div>
</div>

---

# カードコンポーネント

<div class="columns">
<div>

<div class="card">

### 基本カード

シンプルな白背景のカードです。情報をグループ化する際に使用します。

</div>

</div>
<div>

<div class="card-gradient">

### グラデーションカード

オレンジのグラデーションボーダーで、より目立つカードです。

</div>

</div>
</div>

---

# フローチャート風

<div class="flow">
<div>
<div class="card">

### 1. Input

ユーザーからの入力を受け取る

</div>
</div>
<div>
<div class="card-gradient">

### 2. Process

AIモデルで処理を実行

</div>
</div>
<div>
<div class="card">

### 3. Output

結果をユーザーに返す

</div>
</div>
</div>

---

# プロセスフロー（4ステップ）

<div class="flow">
<div>
<div class="card">

### 1. 入力

タスクを明確化

</div>
</div>
<div>
<div class="card-gradient">

### 2. 設計

プロンプト作成

</div>
</div>
<div>
<div class="card">

### 3. 実行

AI に依頼

</div>
</div>
<div>
<div class="card-gradient">

### 4. 検証

結果を確認

</div>
</div>
</div>

---

<!-- _class: lead -->

# 10. インタラクション

---

# FAQ

**Q: AIは完璧な回答を出しますか？**

A: いいえ、AIは確率的なモデルであり、常に正確とは限りません。
<span class="accent">検証が重要</span>です。

---

**Q: どのくらいで習得できますか？**

A: 基本的な使い方は数時間で、応用には継続的な実践が必要です。

---

# Q&A スライド（質問）

## よくある質問

**Q: AIは完璧な回答を出しますか？**

A: いいえ、AIは確率的なモデルであり、常に正確とは限りません。検証が重要です。

**Q: どのくらいで習得できますか？**

A: 基本的な使い方は数時間で、応用には継続的な実践が必要です。

---

# Q&A スライド（サポート）

<div class="info">

### サポート

- ドキュメント: `/docs`
- 質問: Slack #ai-training
- 担当: AI推進チーム

</div>

---

<!-- _class: invert -->

# 準備確認

<div class="columns">
<div>

### 必須

- ✅ PC（ブラウザ）
- ✅ インターネット接続
- ✅ 研修用アカウント

</div>
<div>

### 推奨

- 📝 メモ用紙
- 💬 質問する気持ち
- 🎯 業務での活用イメージ

</div>
</div>

---

# 質問です

<div class="stat">
<div class="stat-number">?</div>
<div class="stat-label">AIを業務で使ったことがありますか？</div>
</div>

<div class="columns-3">
<div class="card">

### A: ある

日常的に使っている

</div>
<div class="card">

### B: 少しだけ

試したことはある

</div>
<div class="card">

### C: ない

初めて

</div>
</div>

---

<!-- _class: lead -->

# 11. 締め

---

# 画像配置

## 基本配置

画像は Markdown 標準の記法で配置できます。

## 背景画像

```markdown
![bg right:40%](image.png)
```

右側40%に背景画像を配置できます。

---

# 引用ブロック

> AIは人間の能力を拡張するツールであり、
> 適切に活用することで、より創造的な仕事に
> 集中できるようになります。
>
> — AI研修資料より

---

# サポート情報

<div class="columns">
<div class="card">

### ドキュメント

📚 `/docs/ai-guide`

社内AIガイドライン

</div>
<div class="card-gradient">

### 質問・相談

💬 Slack `#ai-training`

質問はいつでもどうぞ

</div>
</div>

**担当**: AI推進チーム（ai-team@example.com）

---

<!-- _class: lead -->

# Thank You!

## ご清聴ありがとうございました

<div class="info">

### 次のステップ

1. 実務で試してみる
2. 困ったらSlackで質問
3. 月次勉強会に参加

</div>
