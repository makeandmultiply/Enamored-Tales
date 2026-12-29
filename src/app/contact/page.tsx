import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";
import { LotusDivider } from "@/components/LotusDivider";
import { STUDIO_CONTACT } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Check wedding date availability and connect with Enamored Tales Photo & Films.",
};

export default function ContactPage() {
  return (
    <div className="paper-surface pt-32 sm:pt-40 pb-24 px-6 sm:px-12">
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
        {/* Left Info Column matching kissago.in/contact + real business card details */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <p className="kg-eyebrow">Check Your Date</p>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[#1e2918] leading-[1.04]">
              Let&apos;s check <em>your date.</em>
            </h1>
            <p className="kg-body">
              We take on a limited number of weddings each season. The sooner
              you write, the more likely your date is still open&mdash;peak-season
              celebrations tend to book about a year ahead.
            </p>
          </div>

          <LotusDivider tone="green" className="max-w-xs justify-start" />

          <div className="space-y-5 pt-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4c6244]">
              Connect With Us
            </p>

            <div className="space-y-4 text-sm text-[#1e2918]">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="flex items-start gap-3.5 group"
              >
                <Mail className="w-4 h-4 text-[#4c6244] mt-1 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1e2918]/60 block">
                    Email
                  </span>
                  <span className="text-base group-hover:underline">
                    {STUDIO_CONTACT.email}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${STUDIO_CONTACT.phoneRaw}`}
                className="flex items-start gap-3.5 group"
              >
                <Phone className="w-4 h-4 text-[#4c6244] mt-1 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1e2918]/60 block">
                    Phone
                  </span>
                  <span className="text-base group-hover:underline">
                    {STUDIO_CONTACT.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={STUDIO_CONTACT.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3.5 group"
              >
                <MessageCircle className="w-4 h-4 text-[#4c6244] mt-1 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1e2918]/60 block">
                    WhatsApp
                  </span>
                  <span className="text-base group-hover:underline">
                    Message us on WhatsApp
                  </span>
                </div>
              </a>

              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3.5 group"
              >
                <InstagramIcon className="w-4 h-4 text-[#4c6244] mt-1 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1e2918]/60 block">
                    Instagram
                  </span>
                  <span className="text-base group-hover:underline">
                    {STUDIO_CONTACT.instagramHandle}
                  </span>
                </div>
              </a>

              <a
                href={STUDIO_CONTACT.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3.5 group"
              >
                <MapPin className="w-4 h-4 text-[#4c6244] mt-1 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1e2918]/60 block">
                    Location
                  </span>
                  <span className="text-base group-hover:underline">
                    View Studio on Google Maps
                  </span>
                </div>
              </a>
            </div>

            <p className="text-xs italic text-[#1e2918]/65 pt-3 border-t border-[#1e2918]/15">
              We answer every inquiry ourselves. If you have not heard back
              within three working days, please write again or message us on
              WhatsApp.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactInquiryForm />
        </div>
      </div>
    </div>
  );
}
