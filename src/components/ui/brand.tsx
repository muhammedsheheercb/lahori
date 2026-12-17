import { cn } from "@/lib/utils";

const WORDMARK_SIZES = {
  sm: {
    name: "text-[1.5rem]",
    sub: "text-[0.38rem] tracking-[0.34em]",
  },
  md: {
    name: "text-[2.4rem]",
    sub: "text-[0.5rem] tracking-[0.36em]",
  },
  lg: {
    name: "text-[clamp(3rem,7vw,6rem)]",
    sub: "text-[clamp(0.5rem,0.95vw,0.8rem)] tracking-[0.42em]",
  },
} as const;

interface WordmarkProps {
  size: keyof typeof WORDMARK_SIZES;
  showSub?: boolean;
}

export function Wordmark({ size, showSub = true }: WordmarkProps) {
  const styles = WORDMARK_SIZES[size];
  return (
    <span className="inline-flex flex-col items-center leading-none">
      <span
        className={`font-script text-red ${styles.name}`}
        style={{
          WebkitTextStroke: "0.012em var(--color-cream)",
          paintOrder: "stroke fill",
          filter: "drop-shadow(0 2px 10px rgba(224,27,36,0.28))",
        }}
      >
        Lahori
      </span>
      {showSub && (
        <span
          className={`mt-1 font-body font-semibold text-cream/85 ${styles.sub}`}
        >
          KARAHI &amp; CHARGHA
        </span>
      )}
    </span>
  );
}

export function UrduMark() {
  return (
    <span className="font-urdu inline-flex flex-col items-center" lang="ur">
      <span className="text-[clamp(1.6rem,4vw,3rem)] leading-none text-red">
        لاہوری
      </span>
      <span className="text-[clamp(0.6rem,1.2vw,0.9rem)] text-cream/60">
        کڑاہی اینڈ چرغہ
      </span>
    </span>
  );
}

export function HalalMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-mint/45 bg-mint/10 px-3 py-1",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-3.5 text-mint" aria-hidden>
        <path
          d="M20 6 9 17l-5-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="eyebrow text-mint">Halal</span>
    </span>
  );
}
