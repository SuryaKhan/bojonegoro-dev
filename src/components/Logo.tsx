import Link from "next/link";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

const SIZES = {
  sm: { icon: "h-7 w-7", text: "text-lg" },
  md: { icon: "h-8 w-8", text: "text-xl" },
  lg: { icon: "h-10 w-10", text: "text-2xl" },
};

export function Logo({ className = "", showText = true, size = "md" }: LogoProps) {
  const s = SIZES[size];

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 font-bold tracking-tight select-none ${className}`}
    >
      {/* Monogram B + </> + circuit node terinspirasi dari logo BojonegoroDev */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={s.icon}
        aria-hidden="true"
      >
        {/* Outer cyan B stem with bottom circuit node */}
        <path
          d="M16 50V10H34C43.941 10 50 15.6 50 23.5C50 28.4 47.4 32.1 43.2 34C48.2 35.9 51 40.2 51 46C51 54.4 44.3 58 34.5 58H21V38"
          stroke="currentColor"
          className="text-cyan-500 dark:text-[#00D4FF]"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="16"
          cy="55"
          r="3.5"
          stroke="currentColor"
          className="text-cyan-500 dark:text-[#00D4FF]"
          strokeWidth="3"
        />
        {/* Inner B outline */}
        <path
          d="M21 15H33.5C40.5 15 44.5 18.4 44.5 23.5C44.5 28.3 40.8 31.5 34.2 31.5H21V15Z"
          stroke="currentColor"
          className="text-slate-900 dark:text-white"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M26 36.5H34.5C41.5 36.5 45.5 40 45.5 45.5C45.5 51 41.2 53.5 34.2 53.5H26V36.5Z"
          stroke="currentColor"
          className="text-slate-900 dark:text-white"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Code symbols < / > */}
        <path
          d="M31 20.5L26.5 23.5L31 26.5"
          stroke="currentColor"
          className="text-cyan-500 dark:text-[#00D4FF]"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36 29.5L31 38.5"
          stroke="currentColor"
          className="text-slate-900 dark:text-white"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M34 42L38.5 45L34 48"
          stroke="currentColor"
          className="text-slate-900 dark:text-white"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showText && (
        <span className={s.text}>
          <span className="text-slate-900 dark:text-white">Bojonegoro</span>
          <span className="text-cyan-600 dark:text-[#00D4FF]">Dev</span>
        </span>
      )}
    </Link>
  );
}
