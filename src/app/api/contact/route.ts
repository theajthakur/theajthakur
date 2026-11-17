import { z } from "zod";
import { NextResponse } from "next/server";
import { createMessage } from "@/lib/data/messages";

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(200),
  // Accepts "+91 96951 46906", "09695146906" etc. and stores 10 digits like the old site.
  mobile: z
    .string()
    .transform((v) => v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, ""))
    .pipe(z.string().regex(/^\d{10}$/, "Enter a 10-digit mobile number.")),
  message: z.string().trim().min(10, "Tell me a little more (at least 10 characters).").max(5000),
  company: z.string().optional(), // honeypot field, hidden from people
});

// Light per-instance rate limit: 5 messages per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many messages. Try again in a few minutes, or use WhatsApp." }, { status: 429 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    return NextResponse.json({ errors }, { status: 400 });
  }
  const { company, ...data } = parsed.data;
  if (company) return NextResponse.json({ ok: true }, { status: 201 });

  try {
    await createMessage(data);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    console.error("contact:", e);
    return NextResponse.json({ error: "Your message could not be saved. Email or WhatsApp me instead." }, { status: 500 });
  }
}
