import { formatMoney, shipmentStatusLabel } from "@/lib/utils";
import { adminInbox, storefrontUrl } from "@/lib/email";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function layout(title: string, body: string) {
  return `<!doctype html>
<html>
  <body style="margin:0;background:#f1f1f2;font-family:Nunito,Arial,sans-serif;color:#0f182c;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f1f2;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:8px;overflow:hidden;">
            <tr>
              <td style="background:#0f182c;padding:20px 24px;">
                <p style="margin:0;color:#ff7d24;font-size:11px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;">Nofiano</p>
                <p style="margin:4px 0 0;color:#ffffff;font-size:20px;font-weight:800;">${escapeHtml(title)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:24px;font-size:15px;line-height:1.55;">${body}</td>
            </tr>
            <tr>
              <td style="padding:16px 24px 24px;font-size:12px;color:#75757a;border-top:1px solid #eef0f2;">
                Questions? ${escapeHtml(adminInbox())} · 054 449 22619<br />
                Developed by <a href="https://www.kaytechafrica.com" style="color:#ff7d24;text-decoration:none;">Kaytech Africa</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function button(href: string, label: string) {
  return `<p style="margin:24px 0 0;">
    <a href="${escapeHtml(href)}" style="display:inline-block;background:#ff7d24;color:#fff;text-decoration:none;font-weight:700;padding:12px 18px;border-radius:4px;">${escapeHtml(label)}</a>
  </p>`;
}

type Line = { name: string; variantName?: string | null; quantity: number; lineTotalPesewas: number };

function linesTable(items: Line[]) {
  const rows = items
    .map(
      (item) => `<tr>
        <td style="padding:8px 0;border-bottom:1px solid #eef0f2;">${escapeHtml(item.name)}${item.variantName ? ` <span style="color:#75757a;">· ${escapeHtml(item.variantName)}</span>` : ""} × ${item.quantity}</td>
        <td style="padding:8px 0;border-bottom:1px solid #eef0f2;text-align:right;white-space:nowrap;">${formatMoney(item.lineTotalPesewas)}</td>
      </tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>`;
}

export function orderPlacedCustomerEmail(opts: {
  name: string;
  reference: string;
  items: Line[];
  totalPesewas: number;
  payablePesewas: number;
}) {
  const html = layout(
    "Order received",
    `<p>Hi ${escapeHtml(opts.name.split(" ")[0] || "there")},</p>
     <p>We have your order <strong>${escapeHtml(opts.reference)}</strong>. Complete payment to confirm it.</p>
     ${linesTable(opts.items)}
     <p style="margin:16px 0 0;"><strong>Due now:</strong> ${formatMoney(opts.payablePesewas)}<br /><strong>Order total:</strong> ${formatMoney(opts.totalPesewas)}</p>
     ${button(storefrontUrl(`/track-order`), "Track this order")}
     <p style="margin:16px 0 0;color:#75757a;font-size:13px;">Use ${escapeHtml(opts.reference)} and this email on the track page.</p>`,
  );
  return {
    subject: `Order ${opts.reference} received — complete payment`,
    html,
    text: `Order ${opts.reference} received. Due now ${formatMoney(opts.payablePesewas)}. Track at ${storefrontUrl("/track-order")}`,
  };
}

export function newOrderAdminEmail(opts: {
  name: string;
  email: string;
  phone?: string | null;
  reference: string;
  orderId: string;
  items: Line[];
  payablePesewas: number;
  totalPesewas: number;
}) {
  const html = layout(
    "New order to fulfil",
    `<p><strong>${escapeHtml(opts.name)}</strong> just placed <strong>${escapeHtml(opts.reference)}</strong>.</p>
     <p>${escapeHtml(opts.email)}${opts.phone ? ` · ${escapeHtml(opts.phone)}` : ""}</p>
     ${linesTable(opts.items)}
     <p style="margin:16px 0 0;"><strong>Due now:</strong> ${formatMoney(opts.payablePesewas)}<br /><strong>Order total:</strong> ${formatMoney(opts.totalPesewas)}</p>
     ${button(storefrontUrl(`/admin/orders/${opts.orderId}`), "Open in admin")}`,
  );
  return {
    subject: `New order ${opts.reference} — ${formatMoney(opts.payablePesewas)}`,
    html,
    text: `New order ${opts.reference} from ${opts.name} (${opts.email}). Due now ${formatMoney(opts.payablePesewas)}.`,
  };
}

export function paymentReceiptEmail(opts: {
  name: string;
  reference: string;
  paymentReference: string;
  items: Line[];
  paidPesewas: number;
  remainingPesewas: number;
  channel?: string | null;
}) {
  const html = layout(
    "Payment receipt",
    `<p>Hi ${escapeHtml(opts.name.split(" ")[0] || "there")},</p>
     <p>We received your payment for order <strong>${escapeHtml(opts.reference)}</strong>.</p>
     ${linesTable(opts.items)}
     <p style="margin:16px 0 0;"><strong>Paid:</strong> ${formatMoney(opts.paidPesewas)}<br />
     <strong>Payment ref:</strong> ${escapeHtml(opts.paymentReference)}${opts.channel ? `<br /><strong>Channel:</strong> ${escapeHtml(opts.channel)}` : ""}<br />
     <strong>Balance:</strong> ${opts.remainingPesewas > 0 ? formatMoney(opts.remainingPesewas) : "Settled"}</p>
     ${button(storefrontUrl("/account/orders"), "View your order")}`,
  );
  return {
    subject: `Receipt for ${opts.reference} — ${formatMoney(opts.paidPesewas)}`,
    html,
    text: `Payment received for ${opts.reference}: ${formatMoney(opts.paidPesewas)}. Ref ${opts.paymentReference}.`,
  };
}

export function paymentAdminEmail(opts: {
  name: string;
  email: string;
  reference: string;
  orderId: string;
  paidPesewas: number;
  remainingPesewas: number;
}) {
  const html = layout(
    "Payment received",
    `<p>${escapeHtml(opts.name)} (${escapeHtml(opts.email)}) paid <strong>${formatMoney(opts.paidPesewas)}</strong> on ${escapeHtml(opts.reference)}.</p>
     <p>Remaining: ${opts.remainingPesewas > 0 ? formatMoney(opts.remainingPesewas) : "Settled"}.</p>
     ${button(storefrontUrl(`/admin/orders/${opts.orderId}`), "Open order")}`,
  );
  return {
    subject: `Paid ${formatMoney(opts.paidPesewas)} — ${opts.reference}`,
    html,
    text: `Payment ${formatMoney(opts.paidPesewas)} for ${opts.reference} from ${opts.name}.`,
  };
}

export function sourcingCustomerEmail(opts: { name: string; reference: string; productName: string }) {
  const html = layout(
    "Sourcing request received",
    `<p>Hi ${escapeHtml(opts.name.split(" ")[0] || "there")},</p>
     <p>We received <strong>${escapeHtml(opts.reference)}</strong> for ${escapeHtml(opts.productName)}. A sourcing officer will quote before you pay.</p>
     ${button(storefrontUrl("/account/requests"), "View request")}`,
  );
  return {
    subject: `We received ${opts.reference}`,
    html,
    text: `Sourcing request ${opts.reference} for ${opts.productName} is in. We will quote before you pay.`,
  };
}

export function sourcingAdminEmail(opts: {
  name: string;
  email: string;
  phone?: string | null;
  reference: string;
  requestId: string;
  productName: string;
  quantity: number;
}) {
  const html = layout(
    "New sourcing request",
    `<p><strong>${escapeHtml(opts.name)}</strong> requested ${escapeHtml(opts.productName)} (qty ${opts.quantity}).</p>
     <p>${escapeHtml(opts.email)}${opts.phone ? ` · ${escapeHtml(opts.phone)}` : ""} · ${escapeHtml(opts.reference)}</p>
     ${button(storefrontUrl("/admin/requests"), "Open sourcing desk")}`,
  );
  return {
    subject: `Sourcing ${opts.reference} — ${opts.productName}`,
    html,
    text: `New sourcing request ${opts.reference} from ${opts.name}: ${opts.productName}.`,
  };
}

export function quotationEmail(opts: { name: string; reference: string; totalPesewas: number }) {
  const html = layout(
    "Your quotation is ready",
    `<p>Hi ${escapeHtml(opts.name.split(" ")[0] || "there")},</p>
     <p>${escapeHtml(opts.reference)} is quoted at <strong>${formatMoney(opts.totalPesewas)}</strong>. Pay only if you accept.</p>
     ${button(storefrontUrl("/account/requests"), "Review quotation")}`,
  );
  return {
    subject: `Quotation for ${opts.reference} — ${formatMoney(opts.totalPesewas)}`,
    html,
    text: `${opts.reference} quoted at ${formatMoney(opts.totalPesewas)}.`,
  };
}

export function orderStatusEmail(opts: { name: string; reference: string; status: string }) {
  const label = opts.status.replaceAll("_", " ").toLowerCase();
  const html = layout(
    "Order update",
    `<p>Hi ${escapeHtml(opts.name.split(" ")[0] || "there")},</p>
     <p>Order <strong>${escapeHtml(opts.reference)}</strong> is now <strong>${escapeHtml(label)}</strong>.</p>
     ${button(storefrontUrl("/account/orders"), "View order")}`,
  );
  return {
    subject: `${opts.reference} is ${label}`,
    html,
    text: `Order ${opts.reference} is now ${label}.`,
  };
}

export function shipmentEmail(opts: { name: string; orderReference: string; shipmentName: string; status: string }) {
  const label = shipmentStatusLabel(opts.status);
  const html = layout(
    "Shipment update",
    `<p>Hi ${escapeHtml(opts.name.split(" ")[0] || "there")},</p>
     <p>${escapeHtml(opts.shipmentName)} for order <strong>${escapeHtml(opts.orderReference)}</strong> is now <strong>${escapeHtml(label)}</strong>.</p>
     ${button(storefrontUrl("/account/pre-orders"), "View pre-order")}`,
  );
  return {
    subject: `${opts.shipmentName} — ${label}`,
    html,
    text: `${opts.shipmentName} for ${opts.orderReference} is ${label}.`,
  };
}

export function welcomeEmail(opts: { name: string }) {
  const html = layout(
    "Welcome to Nofiano",
    `<p>Hi ${escapeHtml(opts.name.split(" ")[0] || "there")},</p>
     <p>Your account is ready. Shop ready-stock, Farm Fresh, branding and Global Sourcing from Ghana.</p>
     ${button(storefrontUrl("/shop"), "Start shopping")}`,
  );
  return {
    subject: "Welcome to Nofiano",
    html,
    text: "Your Nofiano account is ready. Shop at " + storefrontUrl("/shop"),
  };
}

export function newsletterEmail() {
  const html = layout(
    "You're on the list",
    `<p>You will get Nofiano deals, flash sales and Farm Fresh slots in this inbox.</p>
     ${button(storefrontUrl("/shop"), "See what's on")}`,
  );
  return {
    subject: "Subscribed to Nofiano updates",
    html,
    text: "You are subscribed to Nofiano deals and flash sales.",
  };
}

export function contactAdminEmail(opts: { name: string; email: string; message: string }) {
  const html = layout(
    "Website message",
    `<p><strong>${escapeHtml(opts.name)}</strong> (${escapeHtml(opts.email)}) wrote:</p>
     <p style="white-space:pre-wrap;">${escapeHtml(opts.message)}</p>`,
  );
  return {
    subject: `Contact form — ${opts.name}`,
    html,
    text: `${opts.name} <${opts.email}>\n\n${opts.message}`,
  };
}

export function contactAckEmail(opts: { name: string }) {
  const html = layout(
    "We got your message",
    `<p>Hi ${escapeHtml(opts.name.split(" ")[0] || "there")},</p>
     <p>Nofiano received your message. We will reply to this email.</p>`,
  );
  return {
    subject: "Nofiano received your message",
    html,
    text: "We received your message and will reply by email.",
  };
}
