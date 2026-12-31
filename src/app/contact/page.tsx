import { pageMetadata, PageSchema } from "@/data/seo";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";
import { LotusDivider } from "@/components/LotusDivider";
import { STUDIO_CONTACT } from "@/data/portfolio";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <div className="paper-surface pt-32 sm:pt-40 pb-24 px-6 sm:px-12">
      <PageSchema path="/contact" />
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <p className="kg-eyebrow">Check Your Date</p>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[#1e2918] leading-[1.04]">
              Let&apos;s Check <em>Your Date.</em>
            </h1>
            <p className="kg-body">
              Planning a wedding or a couple session? Share your dates and venue with our Mumbai team. We also welcome commercial and interior photography enquiries.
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
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1e2918]/85 block">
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
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1e2918]/85 block">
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
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 group"
              >
                <MessageCircle className="w-4 h-4 text-[#4c6244] mt-1 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1e2918]/85 block">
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
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 group"
              >
                <InstagramIcon className="w-4 h-4 text-[#4c6244] mt-1 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1e2918]/85 block">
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
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 group"
              >
                <MapPin className="w-4 h-4 text-[#4c6244] mt-1 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1e2918]/85 block">
                    Location
                  </span>
                  <span className="text-base group-hover:underline">
                    Find Us on Google
                  </span>
                </div>
              </a>
            </div>

            <div className="studio-questions">
              <h2>Before you enquire</h2>
              <details><summary>Where are you based?</summary><p>Enamored Tales is based in Mumbai, Maharashtra, India.</p></details>
              <details><summary>Can we enquire about photos and films together?</summary><p>Yes. Choose photography and wedding films when you prepare your message.</p></details>
              <details><summary>How do we check our date?</summary><p>Share your dates, venue and plans by WhatsApp or email. The studio confirms availability directly.</p></details>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactInquiryForm />
        </div>
      </div>
    </div>
  );
}
