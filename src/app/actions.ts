"use server";

import { deliverLead, type LeadKind } from "@/lib/leads";

export type FormState = { ok: boolean; message: string };

const required: Record<LeadKind, string[]> = {
  seller: ["name", "phone", "address"],
  investor: ["name", "email", "phone"],
  contact: ["name", "email", "message"],
};

const allowed: Record<LeadKind, string[]> = {
  seller: ["name", "phone", "email", "address", "city", "condition", "timeline", "notes", "source"],
  investor: ["name", "email", "phone", "city", "capital", "involvement", "experience", "notes"],
  contact: ["name", "email", "phone", "message"],
};

async function handle(kind: LeadKind, formData: FormData): Promise<FormState> {
  // Honeypot: real visitors never fill this hidden field
  if (formData.get("company_website")) return { ok: true, message: "Thanks! We'll be in touch shortly." };

  const fields: Record<string, string> = {};
  for (const key of allowed[kind]) {
    const v = formData.get(key);
    if (typeof v === "string" && v.trim()) fields[key] = v.trim().slice(0, 2000);
  }
  const missing = required[kind].filter((k) => !fields[k]);
  if (missing.length) return { ok: false, message: `Please fill in: ${missing.join(", ")}.` };
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
    return { ok: false, message: "Please enter a valid email address." };
  if (fields.phone && fields.phone.replace(/\D/g, "").length < 10)
    return { ok: false, message: "Please enter a valid phone number." };

  try {
    await deliverLead(kind, fields);
  } catch (e) {
    console.error("[lead] delivery failed", e);
    return { ok: false, message: "Something went wrong. Please call or email us directly." };
  }
  return {
    ok: true,
    message:
      kind === "seller"
        ? "Thank you! We'll review your property and contact you within 24 hours with your cash offer."
        : "Thank you! A member of our team will contact you within one business day.",
  };
}

export async function submitSeller(_: FormState, fd: FormData) {
  return handle("seller", fd);
}
export async function submitInvestor(_: FormState, fd: FormData) {
  return handle("investor", fd);
}
export async function submitContact(_: FormState, fd: FormData) {
  return handle("contact", fd);
}
