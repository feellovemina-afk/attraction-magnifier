// 🎬 リンク集（/links）の一番上に出す「動画のつづき」。
// TikTok の公開時刻（from）を過ぎたら、その行が自動で一番上のカードになる。
// 予約した動画は、公開の前にここへ足しておけばよい（時刻が来るまでは出ない）。
// href の先が、その時刻にもう開けることを確かめてから足す。

export type VideoFollowUp = {
  /** TikTok の公開時刻（日本時間）。この時刻から一番上に出る */
  from: string;
  /** バッジの文。動画そのもののつづきなら「最新の動画のつづき」、近い話なら「最新の動画とあわせて読みたい」 */
  label: string;
  title: string;
  desc: string;
  href: string;
};

export const videoFollowUps: VideoFollowUp[] = [
  {
    from: "2026-12-20T21:30:00+09:00", // 20本目: 付き合ってない彼が「クリスマス会わない？」と送ってくる理由
    label: "最新の動画のつづき",
    title: "彼から「クリスマスって予定ある？」と来たら",
    desc: "そのまま使える返事を5つ、まとめました（無料の note）",
    href: "https://note.com/attract_mag/n/n66ad8b86379b",
  },
  {
    from: "2026-12-21T21:30:00+09:00", // 21本目: 彼が「おはよう」と送ってくる理由
    label: "最新の動画とあわせて読みたい",
    title: "彼から「おつかれ」と来たら",
    desc: "あいさつのLINEに、そのまま使える返事を5つ（無料の note）",
    href: "https://note.com/attract_mag/n/nbbec27aeef55",
  },
  {
    from: "2026-12-22T21:30:00+09:00", // 22本目: 彼が「電話していい？」と送ってくる理由（note は 12/22 21:00 に予約公開）
    label: "最新の動画のつづき",
    title: "彼から「電話していい？」と来たら",
    desc: "そのまま使える返事を5つ、まとめました（無料の note）",
    href: "https://note.com/attract_mag/n/n90db57c82964",
  },
  {
    from: "2026-12-23T21:30:00+09:00", // 23本目: 彼が「年末は忙しくて」と送ってくる理由と返し方3つ
    label: "最新の動画のつづき",
    title: "年末年始、彼からLINEが来ないとき",
    desc: "待つ？送る？そのまま使える一通を5つ（無料の note）",
    href: "https://note.com/attract_mag/n/n2c202f7ff518",
  },
  {
    from: "2026-12-24T21:30:00+09:00", // 24本目: 彼が「メリークリスマス」と送ってくる理由と返し方3つ（note は 12/24 21:00 に予約公開）
    label: "最新の動画のつづき",
    title: "彼から「メリークリスマス」と来たら",
    desc: "そのまま使える返事を5つ、まとめました（無料の note）",
    href: "https://note.com/attract_mag/n/nca92edba71d7",
  },
  {
    from: "2026-12-26T21:30:00+09:00", // 26本目: 付き合ってない彼が「初詣行かない？」と送ってくる理由と返し方3つ（note は 12/26 21:00 に予約公開）
    label: "最新の動画のつづき",
    title: "彼から「初詣行かない？」と来たら",
    desc: "そのまま使える返事を5つ、まとめました（無料の note）",
    href: "https://note.com/attract_mag/n/n2ab24a638a48",
  },
];

/** これまでの動画のつづき（新しい順）。一番上のカードと同じ行は、画面では出さない */
export const pastFollowUps: { title: string; href: string }[] = [
  { title: "彼から「メリークリスマス」と来たら", href: "https://note.com/attract_mag/n/nca92edba71d7" },
  { title: "年末年始、彼からLINEが来ないとき", href: "https://note.com/attract_mag/n/n2c202f7ff518" },
  { title: "彼から「電話していい？」と来たら", href: "https://note.com/attract_mag/n/n90db57c82964" },
  { title: "彼の返事が「うん」だけのとき", href: "https://note.com/attract_mag/n/n62bc9575a80a" },
  { title: "彼から「おつかれ」と来たら", href: "https://note.com/attract_mag/n/nbbec27aeef55" },
  { title: "彼から「何してる？」と来たら", href: "https://note.com/attract_mag/n/nc6149b16aec3" },
  { title: "彼から「クリスマスって予定ある？」と来たら", href: "https://note.com/attract_mag/n/n66ad8b86379b" },
  { title: "彼から「今度ご飯でも行かない？」と来たら", href: "https://note.com/attract_mag/n/n189f92c13580" },
];

/** いまの時刻で、一番上に出す1件をえらぶ */
export function pickFeatured(now: Date): VideoFollowUp {
  const live = videoFollowUps
    .filter((v) => new Date(v.from).getTime() <= now.getTime())
    .sort((a, b) => new Date(a.from).getTime() - new Date(b.from).getTime());
  return live[live.length - 1] ?? videoFollowUps[0];
}
