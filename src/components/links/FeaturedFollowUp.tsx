"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { pickFeatured, pastFollowUps, videoFollowUps } from "@/data/video-followups";

// 🎬 リンク集の一番上のカードと「これまでの動画のつづき」。
// サーバーが作ったページは最大5分古く、切りかえのあと最初に開いた人には前のカードが出ていた。
// そこで、開いた人のブラウザでも「いまの時刻」でえらび直す（開いたままでも30秒ごとに見直す）。

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}

export default function FeaturedFollowUp({ initialFrom }: { initialFrom: string }) {
  const from = useSyncExternalStore(
    subscribe,
    () => pickFeatured(new Date()).from,
    () => initialFrom,
  );
  const featured = videoFollowUps.find((v) => v.from === from) ?? videoFollowUps[0];
  const past = pastFollowUps.filter((p) => p.href !== featured.href).slice(0, 4);

  return (
    <>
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
    </>
  );
}
