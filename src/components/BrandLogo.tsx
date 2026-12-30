interface BrandLogoProps {
  variant?: "wordmark" | "monogram";
  tone?: "inherit" | "paper" | "gold" | "green";
  className?: string;
}

const TONE_MAP = {
  inherit: "currentColor",
  paper: "#f1ebd8",
  gold: "#dfc798",
  green: "#1e2918",
};

export function BrandLogo({
  variant = "monogram",
  tone = "paper",
  className = "",
}: BrandLogoProps) {
  const isWordmark = variant === "wordmark";
  const src = isWordmark
    ? "/images/logo-wordmark.png"
    : "/images/logo-et.png";

  return (
    <span
      role="img"
      aria-label={
        isWordmark
          ? "Enamored Tales — Photo & Films"
          : "ET. — Enamored Tales monogram"
      }
      className={`inline-block shrink-0 ${className}`}
      style={{
        backgroundColor: TONE_MAP[tone],
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskPosition: "center left",
        maskPosition: "center left",
        aspectRatio: isWordmark ? "2000 / 439" : "8192 / 4705",
      }}
    />
  );
}
