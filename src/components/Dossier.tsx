import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  FileText,
  KeyRound,
  LockKeyhole,
  RotateCcw,
  Star,
} from "lucide-react";
import { BIRTH_DATE_LABEL, EXHIBITS, PHOTOS, SUBJECT } from "../lib/data";
import type { Page } from "../lib/types";
import { cn } from "../utils/cn";
import { CasePhoto, PoliceBadge, Stamp } from "./ui";

type DossierProps = {
  onNavigate: (page: Page) => void;
};

const CHARGES = [
  "Making people feel seen, even on her busiest days.",
  "Excessive dependability. Willingness to show up: unreasonable.",
  "Being impossible not to love. No remorse shown.",
];

export function Dossier({ onNavigate }: DossierProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative rotate-[1.4deg] transition-transform duration-500 hover:rotate-[0.4deg]">
      <div className="dossier-scene relative">
        <div className="absolute -top-[27px] left-4 z-0 flex h-[28px] items-end rounded-t-sm border border-b-0 border-ink/20 bg-folder px-4 pb-1.5">
          <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-ink-soft">
            Case file · {SUBJECT.caseNo}
          </span>
        </div>

        <div className={cn("dossier-book relative", open && "is-open")}>
          <span className="dossier-spine" aria-hidden="true" />

          {/* The inside sheet */}
          <div
            className="dossier-page border border-ink/20 bg-folder p-2.5"
            inert={!open}
          >
            <div className="relative flex h-full flex-col border border-ink/15 bg-paper px-4 pb-4 pt-5 sm:px-5">
              <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:repeating-linear-gradient(0deg,transparent,transparent_27px,var(--color-navy)_28px)]" />
              <PoliceBadge className="pointer-events-none absolute -bottom-6 -right-6 h-40 w-auto text-navy/[0.06]" />

              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[0.52rem] uppercase tracking-[0.17em] text-ink-soft/75">
                    Inside cover · handling notes
                  </p>
                  <p className="mt-1 font-display text-[1.02rem] font-bold text-navy">
                    What&rsquo;s in the file
                  </p>
                </div>
                <Stamp className="rotate-[5deg] text-seal">Top secret</Stamp>
              </div>

              <div className="relative mt-4 rounded-sm border-2 border-ink bg-navy px-4 py-3 text-pearl">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-aqua/80">
                    Case designation
                  </span>
                  <LockKeyhole className="h-3.5 w-3.5 text-aqua/70" />
                </div>
                <p className="mt-1 font-display text-xl font-bold leading-tight">
                  A birthday investigation
                </p>
                <p className="mt-1 font-mono text-[0.48rem] uppercase tracking-[0.13em] text-pearl/55">
                  Subject: {SUBJECT.fullName}
                </p>
              </div>

              <ul className="relative mt-4 divide-y divide-ink/10 border-y border-ink/10">
                {EXHIBITS.map((exhibit) => (
                  <li key={exhibit.id} className="flex items-center gap-3 py-2">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-navy/25 font-mono text-[0.48rem] text-navy">
                      0{exhibit.id}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-display text-[0.88rem] font-semibold text-navy">
                      {exhibit.shortTitle}
                    </span>
                    <span className="shrink-0 font-mono text-[0.42rem] uppercase tracking-[0.1em] text-ink-soft/55">
                      {exhibit.difficulty}
                    </span>
                  </li>
                ))}
                <li className="flex items-center gap-3 py-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-seal/40 font-mono text-[0.48rem] text-seal">
                    05
                  </span>
                  <span className="min-w-0 flex-1 truncate font-display text-[0.88rem] font-semibold text-navy">
                    The vault &amp; mystery boxes
                  </span>
                  <KeyRound className="h-3 w-3 shrink-0 text-seal/70" />
                </li>
              </ul>

              <div className="relative mt-4">
                <p className="eyebrow text-[0.5rem] text-seal">Charge sheet</p>
                <ul className="mt-2 space-y-1.5">
                  {CHARGES.map((charge, index) => (
                    <li key={charge} className="flex items-start gap-2.5">
                      <span className="mt-0.5 font-mono text-[0.5rem] text-seal">0{index + 1}</span>
                      <span className="text-[0.68rem] leading-relaxed text-ink-soft">{charge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-4 flex items-start gap-2.5 rounded-sm border border-dashed border-seal/35 bg-rose/40 px-3 py-2.5">
                <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-seal" />
                <p className="text-[0.66rem] leading-relaxed text-ink-soft">
                  <strong className="font-semibold text-navy">Handling instruction:</strong> do not
                  open before the cake. Do not let the subject see this file. If she asks, act
                  extremely normal.
                </p>
              </div>

              <p className="relative mt-4 font-display text-[0.98rem] italic leading-snug text-navy">
                &ldquo;She notices everything. Act normal.&rdquo;
              </p>
              <p className="relative mt-1 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-ink-soft/60">
                — The birthday committee
              </p>

              <div className="relative mt-auto flex flex-col gap-2 pt-5 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onNavigate("investigation")}
                  className="btn btn-primary flex-1 py-2.5 text-[0.72rem]"
                >
                  Begin the investigation
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="btn btn-outline py-2.5 text-[0.7rem]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Close docket
                </button>
              </div>
            </div>
          </div>

          {/* The cover, hinged on the left like a book */}
          <div
            className={cn("dossier-cover-wrap", open && "is-open")}
            inert={open}
          >
            {/* Outside of the cover */}
            <div className="dossier-cover-face dossier-cover-outer relative flex flex-col border border-ink/20 bg-folder p-2.5 shadow-[0_35px_70px_-35px_color-mix(in_srgb,var(--color-navy-deep)_65%,transparent)]">
              <div className="relative flex flex-1 flex-col border border-ink/15 bg-paper px-4 pb-4 pt-5 sm:px-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[0.52rem] uppercase tracking-[0.17em] text-ink-soft/75">
                      Republic of South Africa
                    </p>
                    <p className="mt-1 font-display text-[1.02rem] font-bold text-navy">
                      Subject profile
                    </p>
                  </div>
                  <Stamp className="rotate-[-7deg] text-seal">Eyes only</Stamp>
                </div>

                <div className="relative mt-4">
                  <CasePhoto
                    src={PHOTOS.dossier.src}
                    alt={PHOTOS.dossier.alt}
                    eager
                    className="aspect-[4/5] w-full border border-ink/20 object-cover"
                  />
                  <span className="absolute -left-2 -top-2 h-6 w-20 rotate-[-5deg] bg-tape/85 shadow-sm" />
                  <span className="absolute -right-2 -top-2 h-6 w-16 rotate-[6deg] bg-tape/85 shadow-sm" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-navy-deep/90 px-3 py-2">
                    <span className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-pearl/80">
                      Case photo · {PHOTOS.dossier.caption}
                    </span>
                    <span className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-aqua">
                      Exhibit A
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="eyebrow text-[0.52rem] text-ink-soft/70">Subject</p>
                  <h2 className="mt-1 font-display text-[1.55rem] font-bold leading-[1.05] tracking-[-0.02em] text-navy">
                    Elaine Portia
                    <br />
                    Mashego
                  </h2>
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-turquoise/50 bg-turquoise/10 px-2.5 py-1 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-navy">
                    <Star className="h-2.5 w-2.5 fill-teal-ink text-teal-ink" />
                    Detective · Birthday girl
                  </p>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-dashed border-ink/20 pt-3">
                  <div className="col-span-2">
                    <dt className="font-mono text-[0.48rem] uppercase tracking-[0.15em] text-ink-soft/60">
                      Known aliases
                    </dt>
                    <dd className="mt-0.5 text-[0.72rem] font-semibold leading-snug text-navy">
                      Sis · Detective · The One Who Always Knows
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.48rem] uppercase tracking-[0.15em] text-ink-soft/60">
                      Birthday on file
                    </dt>
                    <dd className="mt-0.5 text-[0.72rem] font-semibold text-navy">
                      {BIRTH_DATE_LABEL}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.48rem] uppercase tracking-[0.15em] text-ink-soft/60">
                      Classification
                    </dt>
                    <dd className="mt-0.5 text-[0.72rem] font-semibold text-navy">Highly loved</dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-center justify-between border-t border-ink/15 pt-3">
                  <span className="font-mono text-[0.48rem] uppercase tracking-[0.14em] text-ink-soft/60">
                    Filed: this birthday
                  </span>
                  <Stamp className="rotate-[-4deg] px-2 py-1 text-[0.5rem] text-navy">
                    Case open
                  </Stamp>
                </div>

                <div className="mt-auto flex items-center justify-center gap-1.5 rounded-sm border border-dashed border-navy/25 bg-mist/50 px-3 pb-2 pt-3 font-mono text-[0.48rem] uppercase tracking-[0.14em] text-ink-soft/70">
                  <BookOpen className="h-3 w-3" />
                  Click to open the docket
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="absolute inset-0 z-20 rounded-[2px] focus-visible:outline-offset-[-3px]"
                  aria-label="Open the case file docket"
                  aria-expanded={open}
                />
              </div>
            </div>

            {/* Inside of the cover */}
            <div className="dossier-cover-face dossier-cover-inner border border-ink/20 bg-folder p-2.5">
              <div className="relative flex h-full flex-col overflow-hidden border border-ink/15 bg-[color-mix(in_srgb,var(--color-folder)_70%,var(--color-paper))] p-5">
                <div className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:radial-gradient(var(--color-ink)_1px,transparent_1px)] [background-size:10px_10px]" />
                <p className="relative font-mono text-[0.5rem] uppercase tracking-[0.18em] text-ink-soft/70">
                  Inside cover · property of
                </p>
                <p className="relative mt-1 font-display text-[1.1rem] font-bold leading-tight text-navy">
                  The Birthday
                  <br />
                  Department
                </p>

                <div className="relative mt-6 flex items-center gap-2">
                  <PoliceBadge className="h-8 w-auto text-seal" />
                  <span className="font-mono text-[0.48rem] uppercase leading-tight tracking-[0.14em] text-ink-soft/70">
                    Republic of South Africa
                    <br />
                    Heart Division · EPM–001
                  </span>
                </div>

                <div className="relative mt-auto">
                  <div className="rounded-t-sm border-2 border-b-0 border-ink/50 bg-folder/90 px-4 pb-8 pt-4 shadow-[inset_0_8px_18px_-14px_rgba(0,0,0,0.6)]">
                    <p className="font-mono text-[0.46rem] uppercase tracking-[0.16em] text-ink-soft/60">
                      Return to
                    </p>
                    <p className="mt-1 font-display text-[0.95rem] font-bold leading-tight text-navy">
                      Elaine Portia Mashego
                    </p>
                    <p className="mt-1 font-mono text-[0.44rem] uppercase tracking-[0.12em] text-ink-soft/55">
                      If found, please add cake.
                    </p>
                  </div>
                  <div className="relative -mt-6 ml-auto w-24 rotate-[-4deg] border border-ink/30 bg-paper px-2 py-1.5 text-center shadow-sm">
                    <p className="font-mono text-[0.4rem] uppercase tracking-[0.14em] text-seal">
                      Exhibit
                    </p>
                    <p className="font-display text-lg font-black leading-none text-navy">EPM</p>
                  </div>
                </div>

                <div className="relative mt-5 flex items-center justify-between">
                  <span className="font-mono text-[0.44rem] uppercase tracking-[0.14em] text-ink-soft/55">
                    Do not remove
                  </span>
                  <div className="wax-seal h-9 w-9 text-[0.6rem]">EPM</div>
                </div>
                <span className="dossier-cover-shade" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
