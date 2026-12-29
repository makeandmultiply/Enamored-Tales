"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { STUDIO_CONTACT } from "@/data/portfolio";

interface InquiryState {
  names: string;
  email: string;
  phone: string;
  eventDate: string;
  venue: string;
  services: string;
  message: string;
}

const INITIAL_STATE: InquiryState = {
  names: "",
  email: "",
  phone: "",
  eventDate: "",
  venue: "",
  services: "Photography & Wedding Films",
  message: "",
};

export function ContactInquiryForm() {
  const [form, setForm] = useState<InquiryState>(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="moss-surface p-8 sm:p-12 border border-[#dfc798]/30 space-y-6">
        <div className="w-12 h-12 rounded-full bg-[#dfc798] text-[#141c10] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#dfc798]">
            Date Inquiry Logged
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl text-[#f1ebd8]">
            Thank you, {form.names || "friends"}.
          </h3>
          <p className="font-body text-sm text-[#f1ebd8]/80 leading-relaxed">
            We&apos;ve noted your inquiry for{" "}
            <span className="text-[#dfc798]">
              {form.venue || "your celebration"}
            </span>
            . We answer every inquiry ourselves and will get back to you within
            three working days. For urgent dates, feel free to write directly to{" "}
            <a
              href={`mailto:${STUDIO_CONTACT.email}`}
              className="underline text-[#dfc798]"
            >
              {STUDIO_CONTACT.email}
            </a>{" "}
            or call{" "}
            <a
              href={`tel:${STUDIO_CONTACT.phoneRaw}`}
              className="underline text-[#dfc798]"
            >
              {STUDIO_CONTACT.phoneDisplay}
            </a>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(INITIAL_STATE);
            setSubmitted(false);
          }}
          className="font-mono text-xs uppercase tracking-[0.18em] text-[#dfc798] hover:text-[#f1ebd8] cursor-pointer"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#f6f2e4] border border-[#1e2918]/18 p-7 sm:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918]/75 block">
            Couple Names *
          </span>
          <input
            type="text"
            required
            placeholder="Aarav & Devika"
            value={form.names}
            onChange={(e) => setForm({ ...form, names: e.target.value })}
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-sm text-[#1e2918] placeholder:text-[#1e2918]/40 focus:outline-none focus:border-[#1e2918]"
          />
        </label>

        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918]/75 block">
            Email *
          </span>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-sm text-[#1e2918] placeholder:text-[#1e2918]/40 focus:outline-none focus:border-[#1e2918]"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918]/75 block">
            Phone / WhatsApp *
          </span>
          <input
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-sm text-[#1e2918] placeholder:text-[#1e2918]/40 focus:outline-none focus:border-[#1e2918]"
          />
        </label>

        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918]/75 block">
            Wedding Dates *
          </span>
          <input
            type="text"
            required
            placeholder="e.g. Nov 18–20, 2027"
            value={form.eventDate}
            onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-sm text-[#1e2918] placeholder:text-[#1e2918]/40 focus:outline-none focus:border-[#1e2918]"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918]/75 block">
            Venue &amp; City *
          </span>
          <input
            type="text"
            required
            placeholder="Udaipur, Goa, Mumbai..."
            value={form.venue}
            onChange={(e) => setForm({ ...form, venue: e.target.value })}
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-sm text-[#1e2918] placeholder:text-[#1e2918]/40 focus:outline-none focus:border-[#1e2918]"
          />
        </label>

        <label className="block space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918]/75 block">
            Looking For
          </span>
          <select
            value={form.services}
            onChange={(e) => setForm({ ...form, services: e.target.value })}
            className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-sm text-[#1e2918] focus:outline-none focus:border-[#1e2918]"
          >
            <option>Photography &amp; Wedding Films</option>
            <option>Wedding Photography Only</option>
            <option>Wedding Cinema / Films Only</option>
            <option>Intimate Elopement / Pre-Wedding</option>
          </select>
        </label>
      </div>

      <label className="block space-y-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#1e2918]/75 block">
          Tell Us About Your Story *
        </span>
        <textarea
          required
          rows={5}
          placeholder="Tell us about your events, your families, and what resonates with you in our work..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full bg-[#f1ebd8] border border-[#1e2918]/20 px-4 py-3 text-sm text-[#1e2918] placeholder:text-[#1e2918]/40 focus:outline-none focus:border-[#1e2918] resize-y"
        />
      </label>

      <button
        type="submit"
        className="kg-btn bg-[#1e2918] text-[#f1ebd8] border-[#1e2918]"
      >
        <span>Send Inquiry</span>
        <Send className="w-3.5 h-3.5" />
      </button>
    </form>
  );
}
