"use client";

import { useActionState } from "react";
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
      className="w-full rounded-full bg-ink px-6 py-4 text-base font-medium text-cream transition hover:bg-ink-soft disabled:opacity-60"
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
      <div>
        <label className={label} htmlFor="s-city">City</label>
        <CitySelect defaultCity={v.city ?? defaultCity} />
      </div>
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
      <div>
        <label className={label} htmlFor="s-email">Email</label>
        <input id="s-email" name="email" defaultValue={v.email} type="email" className={input} autoComplete="email" />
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
      <Status state={state} />
      <Submit pending={pending}>Get my cash offer →</Submit>
      <p className="text-center text-xs text-ink-soft/60">No obligation. Your information stays private.</p>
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
