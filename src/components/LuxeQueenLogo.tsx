import { cn } from "@/lib/utils";

interface Props {
  className?: string;
  size?: "sm" | "md" | "lg" | "nav";
}

const sizeConfig = {
  sm: {
    word: "text-xl tracking-[0.07em]",
    crown: { w: 14, h: 11, top: "-1.05rem", right: "-0.2rem", rotate: 16 },
    swash: "w-[2.4em] h-[0.38em] -bottom-[0.12em] left-[0.05em]",
    arc: "w-[0.55em] h-[0.35em] -bottom-[0.08em] -right-[0.12em]",
  },
  md: {
    word: "text-[1.65rem] md:text-[1.85rem] tracking-[0.08em]",
    crown: { w: 16, h: 12.5, top: "-1.2rem", right: "-0.22rem", rotate: 17 },
    swash: "w-[2.55em] h-[0.4em] -bottom-[0.14em] left-[0.04em]",
    arc: "w-[0.58em] h-[0.38em] -bottom-[0.09em] -right-[0.14em]",
  },
  lg: {
    word: "text-2xl md:text-[2rem] tracking-[0.085em]",
    crown: { w: 17, h: 13.5, top: "-1.28rem", right: "-0.24rem", rotate: 17 },
    swash: "w-[2.6em] h-[0.42em] -bottom-[0.15em] left-[0.03em]",
    arc: "w-[0.6em] h-[0.4em] -bottom-[0.1em] -right-[0.15em]",
  },
  nav: {
    word: "text-[1.85rem] sm:text-[2.15rem] md:text-[2.5rem] tracking-[0.09em] md:tracking-[0.1em]",
    crown: { w: 20, h: 16, top: "-1.55rem", right: "-0.28rem", rotate: 18 },
    swash: "w-[2.65em] h-[0.44em] -bottom-[0.16em] left-[0.02em]",
    arc: "w-[0.62em] h-[0.42em] -bottom-[0.1em] -right-[0.16em]",
  },
} as const;

function GoldDefs({ id }: { id: string }) {
  return (
    <svg aria-hidden className="absolute w-0 h-0 overflow-hidden" focusable="false">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8f7340" />
          <stop offset="22%" stopColor="#b8954a" />
          <stop offset="42%" stopColor="#e8d9a8" />
          <stop offset="52%" stopColor="#f5edd4" />
          <stop offset="62%" stopColor="#d4b96a" />
          <stop offset="78%" stopColor="#c9a84c" />
          <stop offset="100%" stopColor="#a68942" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function QSwash({ className, gradId }: { className?: string; gradId: string }) {
  return (
    <svg
      viewBox="0 0 56 16"
      className={cn("pointer-events-none absolute luxequeen-logo-swash", className)}
      aria-hidden
    >
      <path
        d="M2 10 C14 15, 28 15, 40 9 S52 4, 54 6"
        fill="none"
        stroke={`url(#${gradId}-gold)`}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LuxeQueenCrown({
  className,
  width,
  height,
  rotate,
  gradId,
}: {
  className?: string;
  width: number;
  height: number;
  rotate: number;
  gradId: string;
}) {
  const stroke = `url(#${gradId}-gold)`;
  return (
    <svg
      viewBox="0 0 28 22"
      width={width}
      height={height}
      className={cn("luxequeen-logo-crown pointer-events-none", className)}
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden
    >
      <g fill={stroke} stroke={stroke} strokeWidth="0.85" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="4" cy="5.5" r="1.15" stroke="none" />
        <circle cx="9" cy="3.2" r="1.1" stroke="none" />
        <circle cx="14" cy="2" r="1.15" stroke="none" />
        <circle cx="19" cy="3.2" r="1.1" stroke="none" />
        <circle cx="24" cy="5.5" r="1.15" stroke="none" />
        <path
          d="M4 6.5 L7 12 L9.5 9 L14 14 L18.5 9 L21 12 L24 6.5"
          fill="none"
          strokeWidth="1.05"
        />
        <path
          d="M4 6.5 L24 6.5"
          fill="none"
          strokeWidth="0.75"
          opacity="0.85"
        />
      </g>
    </svg>
  );
}

function CrownArc({ className, gradId }: { className?: string; gradId: string }) {
  return (
    <svg
      viewBox="0 0 12 10"
      className={cn("pointer-events-none absolute luxequeen-logo-arc", className)}
      aria-hidden
    >
      <path
        d="M1 8 Q6 2, 11 7"
        fill="none"
        stroke={`url(#${gradId}-gold)`}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LuxeQueenLogo({ className, size = "md" }: Props) {
  const cfg = sizeConfig[size];
  const gradId = `lq-${size}`;

  return (
    <span
      className={cn("luxequeen-logo-mark inline-flex items-center", className)}
      aria-label="LuxeQueen"
      role="img"
    >
      <GoldDefs id={gradId} />

      <span
        className={cn(
          "luxequeen-logo-word relative inline-flex items-baseline leading-none font-logo font-medium",
          cfg.word,
        )}
      >
        <span className="luxequeen-logo-fill">Luxe</span>

        <span className="relative inline-block align-baseline">
          <span className="luxequeen-logo-fill relative z-[1]">Q</span>
          <QSwash className={cfg.swash} gradId={gradId} />
        </span>

        <span className="luxequeen-logo-fill">ue</span>

        <span className="relative inline-block align-baseline leading-none">
          <span className="luxequeen-logo-fill">n</span>
          <span
            className="absolute z-10 flex flex-col items-end"
            style={{
              top: cfg.crown.top,
              right: cfg.crown.right,
              transformOrigin: "bottom right",
            }}
          >
            <LuxeQueenCrown
              width={cfg.crown.w}
              height={cfg.crown.h}
              rotate={cfg.crown.rotate}
              gradId={gradId}
            />
            <CrownArc className={cfg.arc} gradId={gradId} />
          </span>
        </span>
      </span>
    </span>
  );
}
