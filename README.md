# かずくんりゅうタイピング

ブラウザーで遊べる日本語ローマ字タイピングゲームです。ランキングは「全体」と6つの時間別部門を左右の矢印で切り替えて見られます。

## 遊び方

`index.html` をブラウザーで開き、「スタート！」を押してください。難易度と制限時間を選べます。ランキングの一番左にある「全体」では、すべての制限時間の記録をまとめてスコア順に表示します。全体ランキングでは各記録の制限時間も表示されます。ランキングはこの端末内に保存されます。オンラインランキングを使う場合は、Google Apps Script版を別途デプロイしてください。

## 1ファイルをダウンロードして遊ぶ

[Kazuryu-Typing-Standalone.html](Kazuryu-Typing-Standalone.html) を開き、GitHub画面の「Download raw file」ボタンで保存してください。保存したHTMLファイルをブラウザーで開けば遊べます。CSSとJavaScriptもファイル内に入っているため、ほかのファイルは必要ありません。

## ファイル

- `index.html`：ゲーム画面
- `styles.css`：デザイン
- `script.js`：問題・入力判定・スコア処理
- `Kazuryu-Typing-Standalone.html`：ダウンロードして単独で遊べる1ファイル版
- `gas/`：オンラインランキング対応のGoogle Apps Script版

Google Apps Script版は `gas/README.md` の手順で設定してください。

## GitHub Pagesで公開する場合

リポジトリの **Settings → Pages** を開き、**Deploy from a branch** を選択して、ブランチを `main`、フォルダーを `/ (root)` に設定して保存してください。公開後はPages設定画面に表示されるURLから遊べます。
