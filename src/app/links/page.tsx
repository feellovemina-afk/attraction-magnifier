import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import type { Metadata } from "next";
import { pickFeatured, pastFollowUps } from "@/data/video-followups";

export const metadata: Metadata = {
  title: "Links | Attraction Magnifier",
  description: "Attraction Magnifierの全コンテンツへのリンク。診断・コラム・SNS・お悩み相談はこちらから。",
};

// 🎬 一番上のカードは src/data/video-followups.ts の予定表から、時刻で自動に切りかわる
export const revalidate = 300;

const links = [
  {
    emoji: "🔮",
    title: "愛着スタイル診断",
    desc: "10問であなたの恋愛パターンがわかる",
    href: "/quiz",
    highlight: true,
  },
  {
    emoji: "📖",
    title: "恋愛心理学コラム",
    desc: "心理学で読み解く、恋の「なぜ？」",
    href: "/columns",
    highlight: false,
  },
  {
    emoji: "📝",
    title: "最新note記事",
    desc: "深掘りコラム・有料記事はこちら",
    href: siteConfig.social.note,
    external: true,
    highlight: false,
  },
  {
    emoji: "💌",
    title: "お悩み相談",
    desc: "匿名で恋愛の悩みを相談できる",
    href: "/contact",
    highlight: false,
  },
  {
    emoji: "🎵",
    title: "TikTok",
    desc: "恋愛心理を1分で学べる動画",
    href: siteConfig.social.tiktok,
    external: true,
    highlight: false,
  },
  {
    emoji: "💬",
    title: "X（旧Twitter）",
    desc: "毎日のミニテク配信中",
    href: siteConfig.social.x,
    external: true,
    highlight: false,
  },
];

export default function LinksPage() {
  const featured = pickFeatured(new Date());
  const past = pastFollowUps.filter((p) => p.href !== featured.href).slice(0, 4);
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-light/30 via-cream to-gold/10 flex flex-col items-center px-4 py-12">
      <img
        src="/profile-icon.png"
        alt="モテ力倍増プランナー"
        className="w-20 h-20 rounded-full object-cover shadow-lg mb-4"
      />
      <h1 className="text-xl font-bold text-charcoal mb-1">Attraction Magnifier</h1>
      <p className="text-sm text-charcoal/50 mb-2">モテ力倍増プランナー</p>
      <p className="text-xs text-charcoal/40 mb-8">あなたの魅力を、そっと引き出す 🦋</p>

      <div className="w-full max-w-md space-y-3">
        <Link
          href={featured.href}
          className="block w-full rounded-2xl p-4 text-center bg-white border-2 border-pink shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
        >
          <span className="inline-block text-[11px] font-bold text-white bg-pink-dark rounded-full px-3 py-0.5">
            🎬 {featured.label}
          </span>
          <p className="font-bold text-base mt-2 text-charcoal text-balance">{featured.title}</p>
          <p className="text-xs mt-1 text-charcoal/60 text-balance">{featured.desc}</p>
          <p className="text-xs mt-2 font-bold text-pink-dark">読む →</p>
        </Link>
        <div className="w-full rounded-2xl px-4 py-3 bg-white/70 border border-pink/30">
          <p className="text-[11px] font-bold text-charcoal/50 text-center mb-1">これまでの動画のつづき</p>
          <ul className="divide-y divide-pink/20">
            {past.map((p) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 py-2 text-sm text-charcoal hover:text-pink-dark"
                >
                  <span>{p.title}</span>
                  <span className="text-pink-dark text-xs shrink-0">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {links.map((link) => {
          const Tag = link.external ? "a" : Link;
          const extraProps = link.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {};
          return (
            <Tag
              key={link.title}
              href={link.href}
              {...extraProps}
              className={`block w-full rounded-2xl p-4 text-center transition-all duration-300 hover:scale-[1.02] hover:shadow-md ${
                link.highlight
                  ? "bg-gradient-to-r from-pink to-gold text-white shadow-md"
                  : "watercolor-card hover:border-pink/30"
              }`}
            >
              <span className="text-2xl">{link.emoji}</span>
              <p className={`font-bold text-sm mt-1 ${link.highlight ? "text-white" : "text-charcoal"}`}>
                {link.title}
              </p>
              <p className={`text-xs mt-0.5 ${link.highlight ? "text-white/80" : "text-charcoal/50"}`}>
                {link.desc}
              </p>
            </Tag>
          );
        })}
      </div>

      <p className="text-xs text-charcoal/30 mt-8">© 2026 Attraction Magnifier</p>
    </div>
  );
}
