import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import cover from "../../docs/cover.png";

const repo = "https://github.com/postcabinets-jp/scheduling";

// On the public project page there is no database behind the app, so sign-in is hidden.
const isProjectPage = process.env.VERCEL_PROJECT_PRODUCTION_URL === "scheduling-sage.vercel.app";

const features = [
  {
    "en": [
      "Booking pages",
      "Invitees pick an open time on a public page and book without an account"
    ],
    "ja": [
      "予約ページ",
      "相手はログインなしで空いている日時を選んで予約できる"
    ]
  },
  {
    "en": [
      "No double booking",
      "The database rejects overlapping bookings for the same host"
    ],
    "ja": [
      "二重予約の防止",
      "同じ人の重なる予約をデータベースが受け付けない"
    ]
  },
  {
    "en": [
      "Event types",
      "Create meetings with duration, buffers, minimum notice, booking window and location type, and turn them on or off"
    ],
    "ja": [
      "予約メニュー",
      "時間、前後の余白、受付期限、予約できる期間、場所を設定し公開を切り替える"
    ]
  },
  {
    "en": [
      "Weekly availability",
      "Set the hours you accept bookings for each weekday"
    ],
    "ja": [
      "週ごとの空き時間",
      "曜日ごとに受付時間を設定する"
    ]
  },
  {
    "en": [
      "Booking list",
      "Review bookings and cancel them from the dashboard"
    ],
    "ja": [
      "予約一覧",
      "ダッシュボードで予約を確認しキャンセルする"
    ]
  },
  {
    "en": [
      "Public profile",
      "One page per username listing your event types"
    ],
    "ja": [
      "公開プロフィール",
      "ユーザー名ごとのページに予約メニューを一覧表示"
    ]
  },
  {
    "en": [
      "Sign-in",
      "Email and password or Google, with password reset email"
    ],
    "ja": [
      "ログイン",
      "メールとパスワード、またはGoogle。パスワード再設定あり"
    ]
  }
];

export const metadata: Metadata = {
  title: "Scheduling | POSTCABINETS",
  description: "Publish a booking page and let people pick a time. 予約ページを公開し、相手に日時を選んでもらうアプリです。",
};

export default function Home() {
  return (
    <div lang="en" className="min-h-screen bg-white text-neutral-950">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <span className="text-base font-bold">Scheduling</span>
        <nav className="flex items-center gap-5 text-sm font-medium">
          <a href={repo} className="hover:underline">GitHub</a>
          {!isProjectPage && <Link href="/login" className="hover:underline">Sign in / ログイン</Link>}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20">
        <section className="py-10 sm:py-16">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Publish a booking page and let people pick a time.</h1>
          <p lang="ja" className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-800">予約ページを公開し、相手に日時を選んでもらうアプリです。</p>
          <p className="mt-5 text-sm text-neutral-700">Open-source, self-hosted alternative to Calendly</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
            <a href={`${repo}#run-it-locally`} className="rounded-lg bg-neutral-950 px-5 py-3 text-white hover:bg-neutral-800">
              Run your own copy / 自分の環境で動かす
            </a>
            {!isProjectPage && (
              <Link href="/register" className="rounded-lg border border-neutral-400 px-5 py-3 hover:bg-neutral-100">
                Create an account / アカウント作成
              </Link>
            )}
          </div>
          <Image src={cover} alt="" priority sizes="(min-width: 1024px) 984px, 100vw" className="mt-12 h-auto w-full rounded-2xl" />
        </section>

        <section>
          <h2 className="text-2xl font-bold">What it does / できること</h2>
          <List items={features} />
        </section>

        <p className="mt-14 border-t border-neutral-300 pt-6 text-sm leading-relaxed text-neutral-800">
          Early stage: this app has not had a security review, so don&apos;t store real customer data in it yet.
          The <a href={`${repo}#readme`} className="font-semibold underline">README</a> lists what isn&apos;t built yet.
          <br />
          <span lang="ja">開発の初期段階です。セキュリティの専門的な確認は受けていないので、実際の顧客データはまだ入れないでください。まだできないことはREADMEに書いています。</span>
        </p>
      </main>

      <footer className="border-t border-neutral-300">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-5 py-6 text-sm">
          <a href="https://post-cabinets.com" className="font-semibold hover:underline">POSTCABINETS</a>
          <a href={`${repo}/blob/main/LICENSE`} className="hover:underline">MIT License</a>
        </div>
      </footer>
    </div>
  );
}

function List({ items }: { items: typeof features }) {
  return (
    <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.en[0]} className="border-t border-neutral-300 pt-4">
          <h3 className="font-semibold">
            {item.en[0]} <span lang="ja" className="font-medium text-neutral-700">/ {item.ja[0]}</span>
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-neutral-800">{item.en[1]}</p>
          <p lang="ja" className="text-sm leading-relaxed text-neutral-800">{item.ja[1]}</p>
        </li>
      ))}
    </ul>
  );
}
