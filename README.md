# かずくんりゅうタイピング

ブラウザーで遊べる日本語ローマ字タイピングゲームです。Web版のランキングはSupabaseを設定するとオンライン共有できます。「全体」と6つの時間別部門を左右の矢印で切り替えて見られます。

## 遊び方

`index.html` をブラウザーで開き、「スタート！」を押してください。難易度と制限時間を選べます。ランキングの一番左にある「全体」では、すべての制限時間の記録をまとめてスコア順に表示します。全体ランキングでは各記録の制限時間も表示されます。Supabaseを設定していない場合や通信に失敗した場合は、ランキングをこの端末に保存します。

ゲーム設定で「ランキングに参加しない」を選ぶと、プレイ終了後のスコアは表示されますが、その記録は端末にもオンラインにも保存されず、順位も表示されません。チェックを外すと通常どおり参加できます。

## Web版にオンラインランキングを設定する

Web版（`index.html` / `script.js` / `styles.css`）のオンラインランキングには無料のSupabaseプロジェクトが必要です。ダウンロード用の `Kazuryu-Typing-Standalone.html` は変更しておらず、引き続き端末内ランキングのみです。GAS版も別のランキング保存先を使います。

1. Supabaseでプロジェクトを作成します。
2. SupabaseのSQL Editorで、次のSQLを一度実行してランキングテーブルと公開読み書きポリシーを作ります。

```sql
create table if not exists public.typing_scores (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 16),
  score bigint not null check (score between -9007199254740991 and 9007199254740991),
  difficulty smallint not null check (difficulty in (1, 2, 3)),
  duration smallint not null check (duration between 10 and 600),
  created_at timestamptz not null default now()
);

alter table public.typing_scores enable row level security;

grant select on public.typing_scores to anon;
grant insert (name, score, difficulty, duration) on public.typing_scores to anon;

drop policy if exists "Anyone can read typing scores" on public.typing_scores;
create policy "Anyone can read typing scores"
  on public.typing_scores for select to anon using (true);

drop policy if exists "Anyone can submit typing scores" on public.typing_scores;
create policy "Anyone can submit typing scores"
  on public.typing_scores for insert to anon with check (true);
```

3. Supabaseのプロジェクト設定でProject URLと公開用キー（`anon` または `sb_publishable_` で始まるキー）を確認します。`service_role` や `sb_secret_` の秘密キーは使わないでください。
4. `script.js` の先頭付近にある `SUPABASE_URL` と `SUPABASE_PUBLIC_KEY` に値を設定します。

```js
const SUPABASE_URL = "https://あなたのプロジェクトID.supabase.co";
const SUPABASE_PUBLIC_KEY = "あなたの公開用キー";
```

初期状態ではこの2つの値が空なので、設定前は端末内ランキングが使われます。

5. 変更した `script.js` をGitHubへ保存します。GitHub Pagesを使っている場合、反映後にWebページを再読み込みしてください。

ランキングは匿名で読み書きできるため、誰でも偽のスコアを登録できる可能性があります。SQLでは記録の削除・変更を許可せず、文字数・難易度・制限時間・スコア型を検査しますが、ゲームの得点が本物かどうかは検証しません。公開ランキングのこの制限を許容できる場合に限り設定してください。公開用キーはブラウザーで見える値であり、秘密キーではありません。RLSポリシーを無効にしたり、秘密キーを公開したりしないでください。

## 1ファイルをダウンロードして遊ぶ

[Kazuryu-Typing-Standalone.html](Kazuryu-Typing-Standalone.html) を開き、GitHub画面の「Download raw file」ボタンで保存してください。保存したHTMLファイルをブラウザーで開けば遊べます。CSSとJavaScriptもファイル内に入っているため、ほかのファイルは必要ありません。このダウンロード版のランキングは端末内に保存されます。「ランキングに参加しない」を選んだプレイは端末にも保存されず、順位も表示されません。

## ファイル

- `index.html`：ゲーム画面
- `styles.css`：Web版のデザイン
- `script.js`：Web版の問題・入力判定・スコア処理・オンラインランキング設定
- `Kazuryu-Typing-Standalone.html`：ダウンロードして単独で遊べる1ファイル版
- `gas/`：オンラインランキング対応のGoogle Apps Script版

Google Apps Script版は `gas/README.md` の手順で設定してください。

## GitHub Pagesで公開する場合

リポジトリの **Settings → Pages** を開き、**Deploy from a branch** を選択して、ブランチを `main`、フォルダーを `/ (root)` に設定して保存してください。公開後はPages設定画面に表示されるURLから遊べます。
