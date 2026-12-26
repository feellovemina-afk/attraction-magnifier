# お悩み相談フォームの受け口（Google Apps Script）

サイトの `/contact` から送られた相談は、`src/app/api/contact/route.ts` が
環境変数 `CONTACT_WEBHOOK_URL` の URL（この Apps Script のウェブアプリ）へ送る。
Apps Script は、相談をスプレッドシートに1行残し、持ち主の Gmail にメールで知らせる。

2026-12-26 に Slack の Webhook から切りかえた（Slack に入るためのメールが使えなくなったため）。

## 作り方（attractionmagnifier の Google アカウントで）

1. Google スプレッドシートを新しく作る（名前の例: 「お悩み相談（サイト）」）。
2. メニューの「拡張機能」→「Apps Script」を開き、`Code.gs` の中身をまるごと貼って保存する。
3. 関数 `test` を選んで「実行」。許可の画面が出るので、持ち主が許可する。
   テストの1行がシートに入り、テストのメールが Gmail に届く。
   - 許可の窓は別の小さい窓で開く。「Google hasn't verified this app」と出たら、
     赤い箱の中の「Go to Untitled project (unsafe)」を押して進む
     （プロジェクトの名前を変えたあとでも、ここには「Untitled project」と出る）。
4. 「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」。
   - 次のユーザーとして実行: 自分
   - アクセスできるユーザー: 全員
5. 出てきたウェブアプリの URL（`https://script.google.com/macros/s/…/exec`）を、
   Vercel の環境変数 `CONTACT_WEBHOOK_URL`（Production）に入れて、デプロイし直す。

## 決まり

- URL は合言葉と同じ。コード・台帳・チャットに書かない（Vercel の環境変数だけに置く）。
- `Code.gs` を直したら、「デプロイを管理」→ 鉛筆 → バージョン「新バージョン」で出し直す（URL は変わらない）。
- 届け先が失敗を返したとき、フォームは「受け取りました」と出さずにエラーを出す。
- メールは1日100通まで（Google の無料アカウントの上限）。超えたぶんもシートには残る。
