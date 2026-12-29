import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="paper-surface min-h-[75vh] flex items-center justify-center px-6 pt-28 pb-20 text-center">
      <div className="max-w-xl space-y-6">
        <p className="kg-eyebrow">404 &bull; Page Not Found</p>
        <h1 className="font-serif text-5xl sm:text-6xl font-light text-[#1e2918]">
          An unwritten <em>chapter.</em>
        </h1>
        <p className="kg-body mx-auto">
          The story or gallery you are looking for has moved or no longer
          exists.
        </p>
        <div className="pt-2">
          <Link href="/" className="kg-btn text-[#1e2918]">
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
