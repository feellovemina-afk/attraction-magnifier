import { NextResponse } from "next/server";

// お悩み相談の届け先（Google Apps Script のウェブアプリ）。
// 受け取った内容を Gmail に送り、スプレッドシートにも1行残す。
// URL は環境変数 CONTACT_WEBHOOK_URL に入れる（コードには書かない）。
const CONTACT_WEBHOOK_URL = process.env.CONTACT_WEBHOOK_URL || "";

const MAX_NICKNAME = 50;
const MAX_CATEGORY = 30;
const MAX_MESSAGE = 5000;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const nickname = clean(body.nickname, MAX_NICKNAME) || "匿名さん";
    const category = clean(body.category, MAX_CATEGORY) || "未選択";
    const message = clean(body.message, MAX_MESSAGE);

    if (!message) {
      return NextResponse.json({ error: "メッセージを入力してください" }, { status: 400 });
    }

    // 届け先が決まっていないときは「受け取りました」と出さない
    if (!CONTACT_WEBHOOK_URL) {
      console.error("contact: CONTACT_WEBHOOK_URL is not set");
      return NextResponse.json({ error: "送信に失敗しました" }, { status: 500 });
    }

    const res = await fetch(CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nickname, category, message }),
      redirect: "follow",
    });

    let delivered = false;
    if (res.ok) {
      const result = await res.json().catch(() => null);
      delivered = result?.ok === true;
    }

    if (!delivered) {
      console.error("contact: delivery failed", res.status);
      return NextResponse.json({ error: "送信に失敗しました" }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "送信に失敗しました" }, { status: 500 });
  }
}
