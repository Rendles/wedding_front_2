import { NextResponse } from "next/server";

type InvitedBy = "couple" | "grooms-parents" | "brides-parents";

const INVITED_BY_LABEL: Record<InvitedBy, string> = {
  "couple": "От молодых",
  "grooms-parents": "От родителей жениха",
  "brides-parents": "От родителей невесты",
};

type Payload = {
  lastName?: unknown;
  firstName?: unknown;
  middleName?: unknown;
  invitedBy?: unknown;
};

const isNonEmptyString = (v: unknown, max = 120): v is string =>
  typeof v === "string" && v.trim().length > 0 && v.trim().length <= max;

const esc = (s: string) =>
  s.replace(/[&<>]/g, (c) =>
    c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;",
  );

function formatTimestamp(d = new Date()): string {
  const parts = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Asia/Bishkek",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("day")}.${get("month")}.${get("year")} ${get("hour")}:${get("minute")}`;
}

export async function POST(request: Request) {
  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
  } catch {
    return NextResponse.json(
      { error: "Некорректный формат запроса" },
      { status: 400 },
    );
  }

  const lastName = typeof payload.lastName === "string" ? payload.lastName.trim() : "";
  const firstName = typeof payload.firstName === "string" ? payload.firstName.trim() : "";
  const middleName = typeof payload.middleName === "string" ? payload.middleName.trim() : "";
  const invitedByRaw = payload.invitedBy;

  if (!isNonEmptyString(lastName)) {
    return NextResponse.json({ error: "Укажите фамилию" }, { status: 400 });
  }
  if (!isNonEmptyString(firstName)) {
    return NextResponse.json({ error: "Укажите имя" }, { status: 400 });
  }
  if (middleName.length > 120) {
    return NextResponse.json({ error: "Отчество слишком длинное" }, { status: 400 });
  }
  if (
    typeof invitedByRaw !== "string" ||
    !(invitedByRaw in INVITED_BY_LABEL)
  ) {
    return NextResponse.json(
      { error: "Укажите, от кого получено приглашение" },
      { status: 400 },
    );
  }
  const invitedBy = invitedByRaw as InvitedBy;

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("[rsvp] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set");
    return NextResponse.json(
      { error: "Сервис временно недоступен" },
      { status: 500 },
    );
  }

  const fullName = [lastName, firstName, middleName].filter(Boolean).join(" ");
  const text = [
    "🎉 <b>Новое подтверждение</b>",
    "",
    `👤 ${esc(fullName)}`,
    `💌 Приглашение от: ${esc(INVITED_BY_LABEL[invitedBy])}`,
    `🕒 ${formatTimestamp()}`,
  ].join("\n");

  try {
    const tgResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      },
    );

    if (!tgResponse.ok) {
      const body = await tgResponse.text().catch(() => "");
      console.error("[rsvp] Telegram API error", tgResponse.status, body);
      return NextResponse.json(
        { error: "Не удалось отправить, попробуйте ещё раз" },
        { status: 502 },
      );
    }
  } catch (err) {
    console.error("[rsvp] Telegram request failed", err);
    return NextResponse.json(
      { error: "Не удалось отправить, попробуйте ещё раз" },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
