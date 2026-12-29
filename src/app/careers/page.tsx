import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CAREERS_ROLES, STUDIO_CONTACT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Enamored Tales Photo & Films as a wedding photographer, cinematographer, or editor.",
};

export default function CareersPage() {
  return (
    <div className="paper-surface pt-32 sm:pt-40 pb-24 px-6 sm:px-12">
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-7">
          <p className="kg-eyebrow">Careers</p>
          <h1 className="kg-heading text-[#1e2918] mt-3">
            Tell stories <em>with us.</em>
          </h1>
          <p className="kg-body mt-5">
            Enamored Tales is a close-knit team of photographers, filmmakers and
            editors who travel across India and abroad to document wedding
            stories as they are: warm, a little chaotic, and beautifully real.
            We are always glad to meet people who see weddings the same way.
          </p>

          <ul className="mt-12 border-t border-[#1e2918]/20 list-none p-0">
            {CAREERS_ROLES.map((role) => (
              <li
                key={role.num}
                className="border-b border-[#1e2918]/20 py-7 grid grid-cols-1 sm:grid-cols-12 gap-4"
              >
                <span className="sm:col-span-2 font-mono text-xs tracking-[0.18em] text-[#4c6244] pt-1">
                  {role.num}
                </span>
                <div className="sm:col-span-10 space-y-2">
                  <h2 className="font-serif text-2xl sm:text-3xl uppercase tracking-[0.03em] text-[#1e2918]">
                    {role.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#1e2918]/85 leading-relaxed">
                    {role.summary}
                  </p>
                  <p className="text-xs text-[#1e2918]/65">{role.details}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 space-y-4">
            <h2 className="font-serif text-2xl uppercase tracking-[0.04em] text-[#1e2918]">
              How to Apply
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[#1e2918]/85 leading-relaxed">
              <li>
                Send a short note introducing yourself and the role you are
                drawn to.
              </li>
              <li>
                Include a link to 2–3 full wedding galleries or films you have
                shot or edited (Google Drive, Vimeo, or portfolio website).
              </li>
              <li>Share your city base and seasonal availability.</li>
            </ul>
            <p className="text-sm italic text-[#1e2918]/70">
              We review every portfolio personally and respond when our vision
              aligns.
            </p>
            <div className="pt-3">
              <a
                href={`mailto:${STUDIO_CONTACT.email}?subject=Portfolio%20%E2%80%94%20Enamored%20Tales%20Careers`}
                className="kg-btn text-[#1e2918]"
              >
                <span>Email your portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#1e2918]/10">
            <Image
              src="/projects/4-2.webp"
              alt="Candid Indian wedding storytelling"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1e2918]/60">
            {STUDIO_CONTACT.email} &bull; {STUDIO_CONTACT.phoneDisplay}
          </p>
        </div>
      </div>
    </div>
  );
}
