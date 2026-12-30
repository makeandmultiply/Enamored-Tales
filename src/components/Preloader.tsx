import { BrandLogo } from "@/components/BrandLogo";
import { LotusDivider } from "@/components/LotusDivider";

// The root layout persists during navigation. Reloading starts the CSS sequence anew.
export function Preloader() {
  return (
    <div aria-hidden="true" className="studio-loader moss-surface">
      <div className="flex flex-col items-center gap-6 text-center">
        <BrandLogo className="h-24 sm:h-28" />
        <LotusDivider tone="gold" className="w-44" />
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#dfc798]">
          Enamored Tales &bull; Photo &amp; Films
        </p>
        <div className="loader-rule" />
      </div>
    </div>
  );
}
