"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { STUDIO_CONTACT } from "@/data/portfolio";

export function WhatsAppForm({ children, className }: { children: ReactNode; className?: string }) {
  const [draft, setDraft] = useState("");

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draft) return;
    const form = event.currentTarget;
    const lines = ["Hello Enamored Tales!"];
    for (const [name, raw] of new FormData(form)) {
      const field = form.elements.namedItem(name);
      if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) continue;
      const value = String(raw).trim();
      if (field.required && !value) field.setCustomValidity("Please enter a value.");
      if (name === "Phone" && !/^\+?[0-9 ()-]+$/.test(value)) field.setCustomValidity("Use a phone number with its country code.");
      else if (name === "Phone" && !/^\d{7,15}$/.test(value.replace(/\D/g, ""))) field.setCustomValidity("Enter a phone number with 7 to 15 digits.");
      if (!field.reportValidity()) return;
      if (value) lines.push(name + ": " + value);
    }
    setDraft(STUDIO_CONTACT.whatsappUrl + "?text=" + encodeURIComponent(lines.join("\n")));
  }

  return (
    <form className={className} method="post" onSubmit={prepare} onInput={event => {
      const field = event.target;
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity("");
      setDraft("");
    }}>
      {children}
      <div className="col-span-full enquiry-action" aria-live="polite">
        <button type="submit" disabled={!!draft} className="caption">Prepare WhatsApp message</button>
        {draft ? <>
          <p>Message ready. Open WhatsApp and press Send to complete your enquiry.</p>
          <a className="outline-link" href={draft} target="_blank" rel="noopener noreferrer">Open WhatsApp ↗</a>
          <p>Can’t open WhatsApp? <a className="underline" href={"mailto:" + STUDIO_CONTACT.email}>Email the studio</a>.</p>
        </> : <p>Review your details before sharing them with the studio on WhatsApp.</p>}
      </div>
    </form>
  );
}
