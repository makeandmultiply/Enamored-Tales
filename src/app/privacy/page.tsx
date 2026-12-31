import { pageMetadata, PageSchema } from "@/data/seo";
import { STUDIO_CONTACT } from "@/data/portfolio";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  return (
    <div className="paper-surface pt-32 sm:pt-40 pb-24 px-6 sm:px-12">
      <PageSchema path="/privacy" />
      <div className="mx-auto max-w-3xl space-y-6">
        <p className="kg-eyebrow">Legal</p>
        <h1 className="font-serif text-5xl text-[#1e2918] font-light">
          Privacy Policy
        </h1>
        <p className="kg-body">
          Enamored Tales Photo &amp; Films respects the privacy of every couple,
          family member, and guest we photograph. Information shared via our
          inquiry form, email ({STUDIO_CONTACT.email}), or WhatsApp is used
          solely to communicate regarding your celebration and deliver
          commissioned photography and film archives.
        </p>
        <p className="kg-body">
          The website prepares your draft on your device. Opening the WhatsApp link shares the draft with WhatsApp. Press Send there to contact the studio.
        </p>
        <p className="kg-body">
          We never sell or distribute personal contact details to third parties.
          Should you wish to update or remove any inquiry correspondence or
          gallery permissions, please contact us directly at{" "}
          {STUDIO_CONTACT.email}.
        </p>
      </div>
    </div>
  );
}
