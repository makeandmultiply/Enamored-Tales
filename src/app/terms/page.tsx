import { pageMetadata, PageSchema } from "@/data/seo";
import { STUDIO_CONTACT } from "@/data/portfolio";

export const metadata = pageMetadata("/terms");

export default function TermsPage() {
  return (
    <div className="paper-surface pt-32 sm:pt-40 pb-24 px-6 sm:px-12">
      <PageSchema path="/terms" />
      <div className="mx-auto max-w-3xl space-y-6">
        <p className="kg-eyebrow">Legal</p>
        <h1 className="font-serif text-5xl text-[#1e2918] font-light">
          Terms &amp; Conditions
        </h1>
        <p className="kg-body">
          All photographs, films, and written essays displayed on this website
          are the intellectual property of Enamored Tales Photo &amp; Films and
          may not be reproduced or redistributed without prior written consent.
        </p>
        <p className="kg-body">
          Wedding bookings are confirmed upon signed agreement and retainer
          receipt. For detailed licensing, archival delivery timelines, or
          booking terms, please contact {STUDIO_CONTACT.email}.
        </p>
      </div>
    </div>
  );
}
