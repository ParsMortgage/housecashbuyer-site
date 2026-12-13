"use client";

import { useActionState, useRef, useState } from "react";
import { submitSeller, submitContact, type FormState } from "@/app/actions";
import { cities } from "@/lib/cities";

const init: FormState = { ok: false, message: "" };
const input =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-ink-soft/40 transition focus:border-brass focus:outline-none focus:ring-4 focus:ring-brass/15";
const label = "mb-1.5 block text-[0.8rem] font-medium tracking-wide text-ink-soft";

function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave blank
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

function Status({ state }: { state: FormState }) {
  if (!state.message) return null;
  return (
    <p
      role="status"
      aria-live="polite"
      className={`rounded-xl px-4 py-3 text-sm ${state.ok ? "bg-sand text-ink" : "bg-red-50 text-red-800"}`}
    >
      {state.message}
    </p>
  );
}

function Submit({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn-primary w-full py-4 text-base disabled:opacity-60"
    >
      {pending ? "Sending…" : children}
    </button>
  );
}

function CitySelect({ defaultCity }: { defaultCity?: string }) {
  // key forces React to apply a restored value after a failed submit
  return (
    <select key={defaultCity ?? ""} name="city" defaultValue={defaultCity ?? ""} className={input}>
      <option value="">Select a city</option>
      {cities.map((c) => (
        <option key={c.slug} value={c.name}>
          {c.name}
        </option>
      ))}
      <option value="Other Ontario">Other (Ontario)</option>
    </select>
  );
}

function Details({ v, defaultCity }: { v: Record<string, string>; defaultCity?: string }) {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="s-name">Full name *</label>
          <input id="s-name" name="name" defaultValue={v.name} required className={input} autoComplete="name" />
        </div>
        <div>
          <label className={label} htmlFor="s-phone">Phone *</label>
          <input id="s-phone" name="phone" defaultValue={v.phone} type="tel" required className={input} autoComplete="tel" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="s-email">Email</label>
          <input id="s-email" name="email" defaultValue={v.email} type="email" className={input} autoComplete="email" />
        </div>
        <div>
          <label className={label} htmlFor="s-city">City</label>
          <CitySelect defaultCity={v.city ?? defaultCity} />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="s-condition">Condition</label>
          <select key={`c-${v.condition ?? ""}`} id="s-condition" name="condition" className={input} defaultValue={v.condition ?? ""}>
            <option value="">Select</option>
            <option>Move-in ready</option>
            <option>Needs minor repairs</option>
            <option>Needs major repairs</option>
            <option>Not sure</option>
          </select>
        </div>
        <div>
          <label className={label} htmlFor="s-timeline">When do you want to sell?</label>
          <select key={`t-${v.timeline ?? ""}`} id="s-timeline" name="timeline" className={input} defaultValue={v.timeline ?? ""}>
            <option value="">Select</option>
            <option>As soon as possible</option>
            <option>Within 30 days</option>
            <option>1 to 3 months</option>
            <option>Just exploring</option>
          </select>
        </div>
      </div>
    </>
  );
}

export function SellerForm({ defaultCity, source }: { defaultCity?: string; source?: string }) {
  const [state, action, pending] = useActionState(submitSeller, init);
  if (state.ok) return <Status state={state} />;
  const v = state.values ?? {};
  return (
    <form action={action} className="relative space-y-3">
      <Honeypot />
      <input type="hidden" name="source" value={source ?? "website"} />
      <div>
        <label className={label} htmlFor="s-address">Property address *</label>
        <input id="s-address" name="address" defaultValue={v.address} required className={input} placeholder="123 Main St" autoComplete="street-address" />
      </div>
      <Details v={v} defaultCity={defaultCity} />
      <Status state={state} />
      <Submit pending={pending}>Get my cash offer →</Submit>
      <p className="text-center text-xs text-ink-soft/60">No obligation. Your information stays private.</p>
    </form>
  );
}

/** Two-step hero form: address first, then contact details. */
export function AddressOfferForm({ defaultCity, source }: { defaultCity?: string; source?: string }) {
  const [state, action, pending] = useActionState(submitSeller, init);
  const [open, setOpen] = useState(false);
  const address = useRef<HTMLInputElement>(null);
  if (state.ok)
    return (
      <div className="rounded-2xl bg-white p-6 text-left shadow-2xl">
        <Status state={state} />
      </div>
    );
  const v = state.values ?? {};
  const expanded = open || !!state.message;
  return (
    <form action={action} className="relative w-full text-left">
      <Honeypot />
      <input type="hidden" name="source" value={source ?? "website"} />
      <div className="flex flex-col gap-2 rounded-xl bg-white p-2 shadow-2xl shadow-black/25 sm:flex-row">
        <label htmlFor="h-address" className="sr-only">Property address</label>
        <div className="flex flex-1 items-center gap-3 px-4">
          <svg viewBox="0 0 24 24" className="h-5 w-5 flex-none text-brass" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" strokeLinejoin="round" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          <input
            ref={address}
            id="h-address"
            name="address"
            defaultValue={v.address}
            required
            placeholder="Enter your home address"
            autoComplete="street-address"
            className="w-full bg-transparent py-3 text-base text-ink placeholder:text-ink-soft/60 focus:outline-none"
          />
        </div>
        {!expanded && (
          <button
            type="button"
            onClick={() => {
              if (!address.current?.value.trim()) return address.current?.reportValidity();
              setOpen(true);
              setTimeout(() => document.getElementById("s-name")?.focus(), 50);
            }}
            className="btn-primary whitespace-nowrap !rounded-lg"
          >
            Get my cash offer
          </button>
        )}
      </div>
      {expanded && (
        <div className="mt-3 space-y-3 rounded-xl bg-white p-5 shadow-2xl shadow-black/25 sm:p-6">
          <p className="font-display text-lg font-bold text-ink">Almost done. Where should we send your offer?</p>
          <Details v={v} defaultCity={defaultCity} />
          <Status state={state} />
          <Submit pending={pending}>Send me my cash offer</Submit>
        </div>
      )}
    </form>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, init);
  if (state.ok) return <Status state={state} />;
  const v = state.values ?? {};
  return (
    <form action={action} className="relative space-y-3">
      <Honeypot />
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="c-name">Full name *</label>
          <input id="c-name" name="name" defaultValue={v.name} required className={input} autoComplete="name" />
        </div>
        <div>
          <label className={label} htmlFor="c-phone">Phone</label>
          <input id="c-phone" name="phone" defaultValue={v.phone} type="tel" className={input} autoComplete="tel" />
        </div>
      </div>
      <div>
        <label className={label} htmlFor="c-email">Email *</label>
        <input id="c-email" name="email" defaultValue={v.email} type="email" required className={input} autoComplete="email" />
      </div>
      <div>
        <label className={label} htmlFor="c-message">Message *</label>
        <textarea id="c-message" name="message" defaultValue={v.message} rows={5} required className={input} />
      </div>
      <Status state={state} />
      <Submit pending={pending}>Send message</Submit>
    </form>
  );
}
