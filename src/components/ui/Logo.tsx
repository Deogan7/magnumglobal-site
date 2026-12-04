type Tone = "dark" | "light";

/**
 * The Magnum Global mark, straight from the logo sheet.
 * tone="dark" is for navy backgrounds, tone="light" for white / Dockside.
 */
export function LogoMark({
  tone = "dark",
  className = "",
  title = "Magnum Global",
}: {
  tone?: Tone;
  className?: string;
  title?: string;
}) {
  const disc = tone === "dark" ? "#123A63" : "#0B1F3A";

  return (
    <svg
      viewBox="0 0 120 120"
      role="img"
      aria-label={title}
      className={className}
    >
      <circle cx="60" cy="60" r="44" fill={disc} />
      <ellipse
        cx="60"
        cy="60"
        rx="20"
        ry="44"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity=".16"
        strokeWidth="2"
      />
      <path
        d="M18 46 Q60 38 102 46"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity=".16"
        strokeWidth="2"
      />
      <polyline
        points="37,82 37,42 60,65 83,42 83,82"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="11"
        strokeLinejoin="miter"
      />
      <path
        d="M32 93 Q46 87 60 93 T88 93"
        fill="none"
        stroke="#F26B1D"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M33 106.8 A54 54 0 0 0 101.4 25.3"
        fill="none"
        stroke="#F26B1D"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="101.4" cy="25.3" r="6" fill="#F26B1D" />
    </svg>
  );
}

const sizes = {
  sm: { mark: "h-10 w-10", name: "text-[22px]", sub: "text-[6.5px]", gap: "gap-2.5" },
  nav: {
    mark: "h-12 w-12 sm:h-[62px] sm:w-[62px]",
    name: "text-[27px] sm:text-[35px]",
    sub: "text-[7.4px] sm:text-[9.6px]",
    gap: "gap-3 sm:gap-3.5",
  },
  md: { mark: "h-12 w-12", name: "text-[26px]", sub: "text-[7.5px]", gap: "gap-3" },
  lg: {
    mark: "h-14 w-14 sm:h-20 sm:w-20",
    name: "text-[32px] sm:text-[46px]",
    sub: "text-[8.7px] sm:text-[12.5px]",
    gap: "gap-3.5 sm:gap-5",
  },
};

/** Primary lockup: mark + MAGNUM / GLOBAL TRADING. */
export function LogoLockup({
  tone = "dark",
  size = "md",
  className = "",
}: {
  tone?: Tone;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const s = sizes[size];
  const name = tone === "dark" ? "text-white" : "text-harbour";
  const sub = tone === "dark" ? "text-signal" : "text-signal-ink";

  return (
    <span className={`inline-flex items-center ${s.gap} ${className}`}>
      <LogoMark tone={tone} className={`${s.mark} shrink-0`} title="" />
      <span className="flex flex-col items-start gap-[0.3em]">
        <span
          className={`font-display font-extrabold leading-[0.9] tracking-[0.01em] ${s.name} ${name}`}
        >
          MAGNUM
        </span>
        <span
          className={`font-display font-semibold leading-none tracking-[0.4em] whitespace-nowrap pl-[0.08em] ${s.sub} ${sub}`}
        >
          GLOBAL TRADING
        </span>
      </span>
    </span>
  );
}
