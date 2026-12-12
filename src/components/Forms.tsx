"use client";

import { useActionState } from "react";
import { submitSeller, submitInvestor, submitContact, type FormState } from "@/app/actions";
import { cities } from "@/lib/cities";

const init: FormState = { ok: false, message: "" };
const input =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20";
const label = "mb-1 block text-sm font-medium text-slate-700";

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
      className={`rounded-lg px-4 py-3 text-sm ${state.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}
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
      className="w-full rounded-lg bg-amber-500 px-6 py-3.5 text-base font-semibold text-slate-900 shadow-sm transition hover:bg-amber-400 disabled:opacity-60"
    >
      {pending ? "Sending…" : children}
    </button>
  );
}

function CitySelect({ defaultCity }: { defaultCity?: string }) {
  return (
    <select name="city" defaultValue={defaultCity ?? ""} className={input}>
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
  return (
    <form action={action} className="relative space-y-3">
      <Honeypot />
      <input type="hidden" name="source" value={source ?? "website"} />
      <div>
        <label className={label} htmlFor="s-address">Property address *</label>
        <input id="s-address" name="address" required className={input} placeholder="123 Main St" autoComplete="street-address" />
      </div>
      <div>
        <label className={label} htmlFor="s-city">City</label>
        <CitySelect defaultCity={defaultCity} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="s-name">Full name *</label>
          <input id="s-name" name="name" required className={input} autoComplete="name" />
        </div>
        <div>
          <label className={label} htmlFor="s-phone">Phone *</label>
          <input id="s-phone" name="phone" type="tel" required className={input} autoComplete="tel" />
        </div>
      </div>
      <div>
        <label className={label} htmlFor="s-email">Email</label>
        <input id="s-email" name="email" type="email" className={input} autoComplete="email" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="s-condition">Condition</label>
          <select id="s-condition" name="condition" className={input} defaultValue="">
            <option value="">Select</option>
            <option>Move-in ready</option>
            <option>Needs minor repairs</option>
            <option>Needs major repairs</option>
            <option>Not sure</option>
          </select>
        </div>
        <div>
          <label className={label} htmlFor="s-timeline">When do you want to sell?</label>
          <select id="s-timeline" name="timeline" className={input} defaultValue="">
            <option value="">Select</option>
            <option>As soon as possible</option>
            <option>Within 30 days</option>
            <option>1 to 3 months</option>
            <option>Just exploring</option>
          </select>
        </div>
      </div>
      <Status state={state} />
      <Submit pending={pending}>Get My Cash Offer</Submit>
      <p className="text-center text-xs text-slate-500">No obligation. Your information stays private.</p>
    </form>
  );
}

export function InvestorForm() {
  const [state, action, pending] = useActionState(submitInvestor, init);
  if (state.ok) return <Status state={state} />;
  return (
    <form action={action} className="relative space-y-3">
      <Honeypot />
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="i-name">Full name *</label>
          <input id="i-name" name="name" required className={input} autoComplete="name" />
        </div>
        <div>
          <label className={label} htmlFor="i-phone">Phone *</label>
          <input id="i-phone" name="phone" type="tel" required className={input} autoComplete="tel" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="i-email">Email *</label>
          <input id="i-email" name="email" type="email" required className={input} autoComplete="email" />
        </div>
        <div>
          <label className={label} htmlFor="i-city">Where are you based?</label>
          <input id="i-city" name="city" className={input} placeholder="e.g. Toronto" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="i-capital">Capital you are considering</label>
          <select id="i-capital" name="capital" className={input} defaultValue="">
            <option value="">Select</option>
            <option>Under $100,000</option>
            <option>$100,000 to $250,000</option>
            <option>$250,000 to $500,000</option>
            <option>$500,000 to $1M</option>
            <option>Over $1M</option>
          </select>
        </div>
        <div>
          <label className={label} htmlFor="i-involvement">Preferred involvement</label>
          <select id="i-involvement" name="involvement" className={input} defaultValue="">
            <option value="">Select</option>
            <option>Passive capital partner</option>
            <option>Joint venture on a specific deal</option>
            <option>Private lending</option>
            <option>Not sure yet</option>
          </select>
        </div>
      </div>
      <div>
        <label className={label} htmlFor="i-experience">Real estate investing experience</label>
        <select id="i-experience" name="experience" className={input} defaultValue="">
          <option value="">Select</option>
          <option>First investment</option>
          <option>1 to 3 properties</option>
          <option>4 or more properties</option>
        </select>
      </div>
      <div>
        <label className={label} htmlFor="i-notes">Anything else we should know?</label>
        <textarea id="i-notes" name="notes" rows={3} className={input} />
      </div>
      <Status state={state} />
      <Submit pending={pending}>Request Investor Information</Submit>
    </form>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, init);
  if (state.ok) return <Status state={state} />;
  return (
    <form action={action} className="relative space-y-3">
      <Honeypot />
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="c-name">Full name *</label>
          <input id="c-name" name="name" required className={input} autoComplete="name" />
        </div>
        <div>
          <label className={label} htmlFor="c-phone">Phone</label>
          <input id="c-phone" name="phone" type="tel" className={input} autoComplete="tel" />
        </div>
      </div>
      <div>
        <label className={label} htmlFor="c-email">Email *</label>
        <input id="c-email" name="email" type="email" required className={input} autoComplete="email" />
      </div>
      <div>
        <label className={label} htmlFor="c-message">Message *</label>
        <textarea id="c-message" name="message" rows={5} required className={input} />
      </div>
      <Status state={state} />
      <Submit pending={pending}>Send Message</Submit>
    </form>
  );
}
