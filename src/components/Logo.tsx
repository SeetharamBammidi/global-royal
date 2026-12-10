import Link from "next/link";

type Props = {
  /** "dark" = for white backgrounds (header). "light" = for dark backgrounds (footer). */
  variant?: "dark" | "light";
  className?: string;
};

export default function Logo({ variant = "dark", className = "" }: Props) {
  const main = variant === "dark" ? "text-slate-900" : "text-white";
  const sub = variant === "dark" ? "text-blue-600" : "text-blue-300";

  return (
    <Link
      href="/"
      aria-label="Global Royal Space Metal – Home"
      className={`inline-flex items-center gap-2 ${className}`}
    >
      {/* Icon: hexagon (metal) + orbit ring + star */}
      <svg
        viewBox="0 0 40 40"
        width="28"
        height="28"
        aria-hidden="true"
        className={sub}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M20 3 35 11.5v17L20 37 5 28.5v-17L20 3Z" />
        <ellipse cx="20" cy="20" rx="14" ry="5.5" transform="rotate(-25 20 20)" strokeWidth="2" />
        <path
          d="m20 13.5 1.9 4 4.3.5-3.2 3 .9 4.3-3.9-2.2-3.9 2.2.9-4.3-3.2-3 4.3-.5 1.9-4Z"
          fill="currentColor"
          stroke="none"
        />
      </svg>

      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span className={`text-[13px] font-extrabold uppercase tracking-wide ${main}`}>
          Global Royal
        </span>
        <span className={`mt-0.5 text-[9px] font-semibold uppercase tracking-[0.28em] ${sub}`}>
          Space Metal
        </span>
      </span>
    </Link>
  );
}