"use client";

import { WhatsAppForm } from "./WhatsAppForm";

export function ContactInquiryForm() {
  return (
    <WhatsAppForm
      className="bg-[#f6f2e4] border border-[#1e2918]/18 p-4 sm:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918] block">
            Your name or couple’s names *
          </span>
          <input
            type="text"
            required
            placeholder="Aarav & Devika"
            name="Names" autoComplete="name" maxLength={100}
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-base text-[#1e2918] placeholder:text-[#1e2918]/65 focus:border-[#1e2918]"
          />
        </label>

        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918] block">
            Email *
          </span>
          <input
            type="email"
            required
            placeholder="you@example.com"
            name="Email" autoComplete="email" maxLength={150}
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-base text-[#1e2918] placeholder:text-[#1e2918]/65 focus:border-[#1e2918]"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918] block">
            Phone / WhatsApp *
          </span>
          <input
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            name="Phone" autoComplete="tel" maxLength={23}
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-base text-[#1e2918] placeholder:text-[#1e2918]/65 focus:border-[#1e2918]"
          />
        </label>

        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918] block">
            Event or shoot dates *
          </span>
          <input
            type="text"
            required
            placeholder="e.g. Nov 18–20, 2027"
            name="Dates" maxLength={100}
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-base text-[#1e2918] placeholder:text-[#1e2918]/65 focus:border-[#1e2918]"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918] block">
            Venue &amp; City *
          </span>
          <input
            type="text"
            required
            placeholder="Udaipur, Goa, Mumbai..."
            name="Venue" maxLength={120}
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-base text-[#1e2918] placeholder:text-[#1e2918]/65 focus:border-[#1e2918]"
          />
        </label>

        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918] block">
            Looking For
          </span>
          <select
            name="Services"
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-base text-[#1e2918] focus:border-[#1e2918]"
          >
            <option>Photography &amp; Wedding Films</option>
            <option>Wedding Photography Only</option>
            <option>Wedding Cinema / Films Only</option>
            <option>Engagement Photography</option>
            <option>Commercial or Interior Photography</option>
            <option>Intimate Elopement / Pre-Wedding</option>
          </select>
        </label>
      </div>

      <label className="block space-y-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918] block">
          Tell us about your plans *
        </span>
        <textarea
          required
          rows={5}
          placeholder="Tell us about your events, your families, and what resonates with you in our work..."
          name="Message" maxLength={600}
          className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-base text-[#1e2918] placeholder:text-[#1e2918]/65 focus:border-[#1e2918] resize-y"
        />
      </label>

    </WhatsAppForm>
  );
}
