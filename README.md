<p align="center"><img src="docs/cover.png" alt="Scheduling: Publish a booking page and let people pick a time." width="100%"></p>

# Scheduling

**Publish a booking page and let people pick a time.** Open-source, self-hosted alternative to Calendly.

予約ページを公開し、相手に日時を選んでもらうアプリです。Calendlyの代わりに、自分の環境で動かせるオープンソースです。

[![CI](https://github.com/postcabinets-jp/scheduling/actions/workflows/ci.yml/badge.svg)](https://github.com/postcabinets-jp/scheduling/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-111111?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-111111?logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-111111?logo=supabase&logoColor=white)

[English](#english) · [日本語](#日本語)

## English

> **Early stage.** This app has not had a security review. Try it, fork it, and build on it, but don't store real customer data in it yet.

### What it does

- **Booking pages** — invitees pick an open time on a public page and book without an account
- **No double booking** — the database rejects overlapping bookings for the same host
- **Event types** — create meetings with duration, buffers, minimum notice, booking window and location type, and turn them on or off
- **Weekly availability** — set the hours you accept bookings for each weekday
- **Booking list** — review bookings and cancel them from the dashboard
- **Public profile** — one page per username listing your event types
- **Sign-in** — email and password or Google, with password reset email

### Not built yet

- **Confirmation and reminder emails** — nothing is sent yet
- **Video meeting links (Google Meet, Zoom, Teams)** — no link is generated; connect buttons are disabled
- **Calendar sync (Google, Outlook)** — connect buttons are disabled
- **Webhooks** — URLs can be saved, but nothing ever sends an event to them
- **Teams and round-robin** — tables and a read-only page only; team creation is disabled
- **Date overrides and daily booking limits** — database columns exist but the app never reads them
- **Custom booking questions** — the booking form renders them, but there is no screen to create them
- **Editing event types** — the card links to an edit page that does not exist
- **Rescheduling by the invitee** — they can cancel from the confirmation page, but not change the time

### Run it locally

You need Node.js 22 and a [Supabase](https://supabase.com) project.

1. Clone and install.

   ```bash
   git clone https://github.com/postcabinets-jp/scheduling.git
   cd scheduling
   npm install
   ```

2. Run the migration in the Supabase SQL editor.

   - `supabase/migrations/0001_initial_schema.sql`

3. Create `.env.local`.

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. Start the app and open http://localhost:3000.

   ```bash
   npm run dev
   ```

To use Google sign-in, enable the Google provider in Supabase Auth and add your redirect URLs.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpostcabinets-jp%2Fscheduling&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY,SUPABASE_SERVICE_ROLE_KEY,NEXT_PUBLIC_APP_URL&project-name=scheduling)

### Stack and tests

Next.js 16 · React 19 · TypeScript 5 · Supabase · Tailwind CSS 4 · Zod 4 · date-fns 4 · Vitest 4

`npm test` runs unit tests for input validation. There are no end-to-end tests yet.

## 日本語

> **開発の初期段階です。** セキュリティの専門的な確認は受けていません。試用や改造は自由ですが、実際の顧客データはまだ入れないでください。

### できること

- **予約ページ**: 相手はログインなしで空いている日時を選んで予約できる
- **二重予約の防止**: 同じ人の重なる予約をデータベースが受け付けない
- **予約メニュー**: 時間、前後の余白、受付期限、予約できる期間、場所を設定し公開を切り替える
- **週ごとの空き時間**: 曜日ごとに受付時間を設定する
- **予約一覧**: ダッシュボードで予約を確認しキャンセルする
- **公開プロフィール**: ユーザー名ごとのページに予約メニューを一覧表示
- **ログイン**: メールとパスワード、またはGoogle。パスワード再設定あり

### まだできないこと

- **確認・リマインダーメール**: 送る処理がまだない
- **会議URLの自動発行**: 生成されず、接続ボタンは無効
- **カレンダー連携**: 接続ボタンは無効
- **Webhook**: URLは登録できるがイベントを送る処理がない
- **チームと持ち回り予約**: 表示のみで作成ボタンは無効
- **特定日のブロックと1日の上限**: DBの列だけでアプリは使っていない
- **独自の質問項目**: 予約画面は表示できるが作成する画面がない
- **予約メニューの編集**: リンク先の編集画面がない
- **予約者による日程変更**: 確定画面からキャンセルはできるが、日時の変更はできない

### 手元で動かす

Node.js 22と[Supabase](https://supabase.com)のプロジェクトが必要です。

1. コードを取得して、必要なパッケージを入れます。

   ```bash
   git clone https://github.com/postcabinets-jp/scheduling.git
   cd scheduling
   npm install
   ```

2. SupabaseのSQLエディタで、次のファイルを実行します。

   - `supabase/migrations/0001_initial_schema.sql`

3. 上の英語の手順3と同じ内容で`.env.local`を作ります。

4. `npm run dev`で起動し、http://localhost:3000 を開きます。

Googleログインを使うときは、Supabase AuthでGoogleを有効にし、戻り先のURLを登録します。

`npm test`で入力チェックの単体テストが動きます。画面を通したテストはまだありません。

## License

[MIT](LICENSE)

---

Built by [POSTCABINETS](https://post-cabinets.com) in Osaka, Japan. More projects: [github.com/postcabinets-jp](https://github.com/postcabinets-jp)
