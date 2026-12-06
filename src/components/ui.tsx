import { useState, type ReactNode } from "react";
import { Camera } from "lucide-react";
import { cn } from "../utils/cn";

export function PoliceBadge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 74" className={cn("h-11 w-auto", className)} aria-hidden="true">
      <path
        d="M32 2.5 59 12v22.3C59 52.4 47.6 65.4 32 71.5 16.4 65.4 5 52.4 5 34.3V12L32 2.5Z"
        fill="currentColor"
      />
      <path
        d="M32 9.4 52.6 16.5v17.6C52.6 46.9 43.7 58 32 63.6 20.3 58 11.4 46.9 11.4 34.1V16.5L32 9.4Z"
        fill="none"
        stroke="var(--color-pearl)"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <circle cx="32" cy="33.5" r="14.6" fill="var(--color-turquoise)" />
      <circle cx="32" cy="33.5" r="12" fill="none" stroke="var(--color-navy)" strokeOpacity="0.35" strokeWidth="0.8" />
      <path
        d="m32 23.4 2.8 5.86 6.45.86-4.72 4.46 1.18 6.4L32 37.92l-5.71 3.06 1.18-6.4-4.72-4.46 6.45-.86L32 23.4Z"
        fill="var(--color-navy-deep)"
      />
      <circle cx="32" cy="15" r="1.35" fill="var(--color-pearl)" opacity="0.8" />
      <circle cx="20" cy="19.4" r="0.9" fill="var(--color-pearl)" opacity="0.55" />
      <circle cx="44" cy="19.4" r="0.9" fill="var(--color-pearl)" opacity="0.55" />
    </svg>
  );
}

export function Stamp({
  children,
  className,
  animate = false,
}: {
  children: ReactNode;
  className?: string;
  animate?: boolean;
}) {
  return (
    <span className={cn("stamp select-none", animate && "animate-stamp", className)}>
      {children}
    </span>
  );
}

export function Kicker({
  children,
  className,
  light = false,
}: {
  children: ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-3",
        light ? "text-aqua" : "text-ink-soft",
        className,
      )}
    >
      <span className={cn("inline-block h-px w-6", light ? "bg-aqua/70" : "bg-ink/35")} />
      {children}
    </p>
  );
}

export function Monogram({
  initials,
  className,
}: {
  initials: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "grid h-12 w-12 shrink-0 place-items-center rounded-full border border-navy/20 bg-mist font-display text-lg font-semibold text-navy",
        className,
      )}
    >
      {initials}
    </span>
  );
}

export function Dot({ className }: { className?: string }) {
  return <span className={cn("inline-block h-1 w-1 rounded-full bg-turquoise", className)} />;
}

export function Pin({ className }: { className?: string }) {
  return (
    <span className={cn("relative block h-3.5 w-3.5", className)} aria-hidden="true">
      <span className="absolute inset-0 rounded-full bg-seal shadow-[0_3px_4px_rgba(0,0,0,0.35)]" />
      <span className="absolute left-[3px] top-[2px] h-1 w-1 rounded-full bg-white/70" />
    </span>
  );
}

export function CasePhoto({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "photo-placeholder grid place-items-center text-pearl",
          className,
        )}
        role="img"
        aria-label={alt}
      >
        <div className="px-4 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full border border-aqua/35 bg-navy-deep/40 text-aqua">
            <Camera className="size-5" strokeWidth={1.5} />
          </span>
          <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-aqua">
            Case photo
          </p>
          <p className="mt-1 font-mono text-[0.58rem] font-semibold tracking-[0.08em]">
            {src.replace("/images/", "")}
          </p>
          <p className="mt-1 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-pearl/65">
            Add to public/images/
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function Envelope({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 200" className={cn("w-full", className)} aria-hidden="true">
      <defs>
        <linearGradient id="env-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-paper)" />
          <stop offset="100%" stopColor="var(--color-folder)" />
        </linearGradient>
      </defs>
      <rect x="8" y="18" width="284" height="174" rx="5" fill="url(#env-body)" stroke="var(--color-ink)" strokeOpacity="0.22" />
      <path d="M8 22 150 126 292 22" fill="none" stroke="var(--color-ink)" strokeOpacity="0.24" strokeWidth="1.2" />
      <path d="M8 188 108 98M292 188 192 98" fill="none" stroke="var(--color-ink)" strokeOpacity="0.14" strokeWidth="1.2" />
      <path d="M10 20 150 130 290 20" fill="var(--color-pearl)" fillOpacity="0.5" stroke="var(--color-ink)" strokeOpacity="0.14" />
      <g transform="translate(150 104)">
        <circle r="25" fill="var(--color-seal)" />
        <circle r="21" fill="none" stroke="var(--color-rose)" strokeOpacity="0.45" />
        <text
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Georgia, serif"
          fontSize="15"
          fill="var(--color-paper)"
          letterSpacing="1"
        >
          EPM
        </text>
      </g>
    </svg>
  );
}
