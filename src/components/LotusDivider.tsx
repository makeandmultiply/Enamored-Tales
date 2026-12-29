interface LotusDividerProps {
  tone?: "gold" | "green";
  className?: string;
}

export function LotusDivider({
  tone = "gold",
  className = "",
}: LotusDividerProps) {
  const strokeColor = tone === "gold" ? "#dfc798" : "#1e2918";
  const lineOpacity = tone === "gold" ? "opacity-40" : "opacity-25";

  return (
    <div
      aria-hidden="true"
      className={`lotus-divider flex items-center justify-center gap-4 ${className}`}
    >
      <span
        className={`h-px flex-1 max-w-28 ${lineOpacity}`}
        style={{ backgroundColor: strokeColor }}
      />
      <svg
        width="38"
        height="24"
        viewBox="0 0 64 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M32 6C27 14 27 24 32 32C37 24 37 14 32 6Z"
          stroke={strokeColor}
          strokeWidth="1.6"
        />
        <path
          d="M32 32C24 28 19 20 20 11C25 14 29 22 32 32Z"
          stroke={strokeColor}
          strokeWidth="1.6"
        />
        <path
          d="M32 32C40 28 45 20 44 11C39 14 35 22 32 32Z"
          stroke={strokeColor}
          strokeWidth="1.6"
        />
        <path
          d="M32 32C20 32 11 26 8 18C16 19 24 24 32 32Z"
          stroke={strokeColor}
          strokeWidth="1.6"
        />
        <path
          d="M32 32C44 32 53 26 56 18C48 19 40 24 32 32Z"
          stroke={strokeColor}
          strokeWidth="1.6"
        />
      </svg>
      <span
        className={`h-px flex-1 max-w-28 ${lineOpacity}`}
        style={{ backgroundColor: strokeColor }}
      />
    </div>
  );
}
