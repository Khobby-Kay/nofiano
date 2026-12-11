import { appUrl } from "@/lib/app-url";

export function emailEnabled() {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export function adminInbox() {
  return (process.env.ADMIN_EMAIL || "info@nofiano.com").trim();
}

export function fromAddress() {
  return process.env.EMAIL_FROM?.trim() || "Nofiano <info@nofiano.com>";
}

export function storefrontUrl(path = "/") {
  return `${appUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

export function queueMail(work: () => Promise<unknown>) {
  void work().catch((err) => console.error("[email]", err));
}

export function orderCustomer(order: {
  guestEmail?: string | null;
  guestName?: string | null;
  guestPhone?: string | null;
  user?: { email: string; name: string; phone?: string | null } | null;
}) {
  return {
    email: order.guestEmail || order.user?.email || "",
    name: order.guestName || order.user?.name || "Customer",
    phone: order.guestPhone || order.user?.phone || null,
  };
}

export async function sendMail(opts: {
  to: string | string[] | null | undefined;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}) {
  const to = (Array.isArray(opts.to) ? opts.to : [opts.to])
    .map((value) => value?.trim())
    .filter((value): value is string => Boolean(value));
  if (!to.length) return { skipped: true as const };

  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) {
    console.warn(`[email] skipped (no RESEND_API_KEY): ${opts.subject} → ${to.join(", ")}`);
    return { skipped: true as const };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress(),
      to,
      subject: opts.subject,
      html: opts.html,
      text: opts.text,
      reply_to: opts.replyTo || adminInbox(),
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error("[email] Resend error", res.status, body);
    return { skipped: false as const, error: body };
  }
  return { skipped: false as const };
}
