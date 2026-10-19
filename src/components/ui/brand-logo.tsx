import Link from "next/link";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  href = "/",
}: BrandLogoProps) {
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none group">
      <svg
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0 transition-transform duration-200 group-hover:scale-105`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="zeytufan-top" x1="4" y1="6" x2="58" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#09291E" />
            <stop offset="65%" stopColor="#1B6B4E" />
            <stop offset="100%" stopColor="#58BD8B" />
          </linearGradient>
          <linearGradient id="zeytufan-diag" x1="54" y1="10" x2="10" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#72CC9B" />
            <stop offset="50%" stopColor="#1D6F51" />
            <stop offset="100%" stopColor="#09281D" />
          </linearGradient>
          <linearGradient id="zeytufan-bottom" x1="22" y1="44" x2="58" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6DC897" />
            <stop offset="100%" stopColor="#267D5C" />
          </linearGradient>
        </defs>
        {/* Top bar of Z */}
        <path
          d="M16 6H50C55.5228 6 60 10.4772 60 16C60 17.1046 59.1046 18 58 18H8C5.79086 18 4 16.2091 4 14C4 9.58172 7.58172 6 12 6H16Z"
          fill="url(#zeytufan-top)"
        />
        {/* Bottom leaf bar of Z */}
        <path
          d="M35 36H50C55.5228 36 60 40.4772 60 46C60 48.2091 58.2091 50 56 50H21L35 36Z"
          fill="url(#zeytufan-bottom)"
        />
        {/* Diagonal ribbon of Z */}
        <path
          d="M47 8.5C51.5 6 58.5 8.5 59.5 14C60.2 17.5 58 20.8 55 23.5L19 50C14.5 53 7 50.5 5.5 45.5C4.5 42 6.8 38.5 10 35.5L47 8.5Z"
          fill="url(#zeytufan-diag)"
        />
      </svg>
      <span
        className={`font-bold tracking-tight ${textSizes[size]} ${
          variant === "light" ? "text-white" : "text-[#0b2e22]"
        }`}
      >
        zeytufan
      </span>
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link href={href} className="focus:outline-none">
      {content}
    </Link>
  );
}
