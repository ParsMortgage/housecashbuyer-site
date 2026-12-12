import "server-only";

export type LeadKind = "seller" | "investor" | "contact";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Delivers a lead. Configure with environment variables:
 *  - RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL: email the lead via Resend
 *  - LEAD_WEBHOOK_URL: POST the lead as JSON (e.g. Zapier, Make, a CRM)
 * With nothing configured, the lead is written to the server log.
 */
export async function deliverLead(kind: LeadKind, fields: Record<string, string>) {
  const payload = { kind, submittedAt: new Date().toISOString(), ...fields };
  const tasks: Promise<unknown>[] = [];

  const { RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL, LEAD_WEBHOOK_URL } = process.env;

  if (RESEND_API_KEY && LEAD_TO_EMAIL && LEAD_FROM_EMAIL) {
    const rows = Object.entries(payload)
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;font-weight:600">${escape(k)}</td><td>${escape(String(v))}</td></tr>`)
      .join("");
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: LEAD_FROM_EMAIL,
          to: LEAD_TO_EMAIL.split(",").map((s) => s.trim()),
          reply_to: fields.email || undefined,
          subject: `New ${kind} lead: ${fields.name || "Unknown"}${fields.city ? ` (${fields.city})` : ""}`,
          html: `<table>${rows}</table>`,
        }),
      }).then((r) => {
        if (!r.ok) throw new Error(`Resend failed: ${r.status}`);
      }),
    );
  }

  if (LEAD_WEBHOOK_URL) {
    tasks.push(
      fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).then((r) => {
        if (!r.ok) throw new Error(`Webhook failed: ${r.status}`);
      }),
    );
  }

  if (tasks.length === 0) {
    console.log("[lead]", JSON.stringify(payload));
    return;
  }
  await Promise.all(tasks);
}
