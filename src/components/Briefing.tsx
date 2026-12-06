import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CakeSlice,
  Check,
  Eye,
  FileText,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  MailOpen,
  PenLine,
  Quote,
  Search,
  Sparkles,
  Star,
} from "lucide-react";
import { Footer } from "./Footer";
import { Dossier } from "./Dossier";
import { CasePhoto, Kicker, Pin, PoliceBadge, Stamp } from "./ui";
import { EXHIBITS, PHOTOS, SUBJECT } from "../lib/data";
import type { Page, SolvedMap } from "../lib/types";
import { cn } from "../utils/cn";

type BriefingProps = {
  solved: SolvedMap;
  solvedCount: number;
  onNavigate: (page: Page) => void;
  onExhibit: (id: number) => void;
};

const MARQUEE_ITEMS = [
  "Top secret",
  "Happy birthday Elaine",
  "Case no. EPM–001",
  "Four exhibits",
  "Seven mystery boxes",
  "No peeking",
  "Republic of South Africa",
];

const HOW_IT_WORKS = [
  {
    number: "01",
    icon: FileText,
    title: "Read the brief",
    body: "Meet the subject, review the charge sheet, and find out why a birthday needed a whole investigation.",
  },
  {
    number: "02",
    icon: Fingerprint,
    title: "Crack four exhibits",
    body: "Cross-check alibis, break a cipher, rebuild a shredded file, and restore the evidence room. Each cleared exhibit reveals one number.",
  },
  {
    number: "03",
    icon: MailOpen,
    title: "Open the mystery boxes",
    body: "Enter the four numbers in order. The envelope unlocks a letter we have been trying very hard not to spoil.",
  },
];

export function Briefing({ solved, solvedCount, onNavigate, onExhibit }: BriefingProps) {
  const allSolved = solvedCount === EXHIBITS.length;

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="docket-hero relative overflow-hidden text-pearl">
        <div
          className="dotted-grid pointer-events-none absolute inset-0 opacity-[0.13]"
          style={{
            maskImage: "radial-gradient(ellipse at 50% 20%, black, transparent 72%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 20%, black, transparent 72%)",
          }}
        />
        <div className="pointer-events-none absolute -right-28 bottom-0 h-96 w-96 rounded-full bg-turquoise/14 blur-[120px]" />

        <div className="relative mx-auto max-w-[1320px] px-5 pb-20 pt-12 md:px-8 md:pb-28 md:pt-20">
          <div className="grid items-center gap-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
            <div className="reveal-up relative z-20">
              <div className="flex flex-wrap items-center gap-3">
                <Kicker light>A top-secret birthday investigation</Kicker>
                <span className="hidden h-3 w-px bg-pearl/30 sm:block" />
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-pearl/70">
                  File no. {SUBJECT.caseNo}
                </span>
                <span className="sticker rotate-[-3deg] border-pearl/70 bg-seal text-pearl shadow-[3px_3px_0_var(--color-pearl)]">
                  Top secret
                </span>
              </div>

              <h1 className="mt-7 font-display text-[clamp(3rem,6.6vw,5.6rem)] font-light leading-[0.92] tracking-[-0.035em]">
                A birthday case
                <br />
                <em className="relative inline-block pr-2 font-semibold italic text-turquoise">
                  worth
                  <svg
                    viewBox="0 0 200 14"
                    className="absolute -bottom-2 left-0 w-full text-aqua/60"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d="M2 9c38-6 92-8 196-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </em>{" "}
                cracking.
              </h1>

              <p className="mt-8 max-w-[35rem] text-pretty text-[1.02rem] leading-relaxed text-pearl/78 md:text-[1.08rem]">
                Detective Elaine Portia Mashego spends her days solving other people&rsquo;s cases. This
                time the file has her name on it. Four clues stand between her and the birthday
                message — and we did not make it <em className="font-display italic text-aqua">too</em> easy.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button onClick={() => onNavigate("investigation")} className="btn btn-primary group">
                  Begin the investigation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
                </button>
                <a href="#brief" className="btn btn-ghost-light">
                  Read the case brief
                  <ArrowDown className="h-4 w-4" strokeWidth={2} />
                </a>
              </div>

              <dl className="mt-12 grid max-w-lg grid-cols-1 gap-y-4 border-t border-pearl/20 pt-5 sm:grid-cols-3 sm:gap-x-6">
                {[
                  ["Filed by", SUBJECT.filedBy],
                  ["Jurisdiction", SUBJECT.jurisdiction],
                  ["Case status", allSolved ? "Cracked" : "Unopened"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="eyebrow text-[0.56rem] text-aqua/75">{label}</dt>
                    <dd className="mt-1.5 text-[0.82rem] font-semibold leading-snug text-pearl">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Dossier */}
            <div className="relative z-10 mx-auto w-full max-w-[440px] pb-12 lg:mt-2">
              <div className="absolute inset-x-3 bottom-0 top-8 rotate-[-3.5deg] border border-aqua/30 bg-turquoise-rich/80 shadow-[0_25px_50px_-30px_color-mix(in_srgb,var(--color-navy-deep)_50%,transparent)]" />
              <div className="absolute -right-3 top-[42%] z-30 hidden rotate-[7deg] border border-ink/25 bg-aqua-mist px-3 py-2 text-center font-mono text-[0.52rem] uppercase leading-tight tracking-[0.16em] text-ink-soft shadow-md sm:block">
                Confidential
                <br />
                <span className="text-seal">For birthday eyes only</span>
              </div>

              <Dossier onNavigate={onNavigate} />

              <div className="absolute -bottom-1 -left-2 z-30 w-[210px] rotate-[-6deg] bg-aqua p-4 pt-5 shadow-[0_18px_35px_-18px_color-mix(in_srgb,var(--color-navy-deep)_50%,transparent)] sm:-left-6">
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2">
                  <Pin />
                </span>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-navy/50">
                  Note to self
                </p>
                <p className="mt-1.5 font-display text-[0.83rem] italic leading-snug text-navy">
                  “She notices everything. Act normal.”
                </p>
                <p className="mt-2 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-navy/50">
                  — The birthday committee
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ──────────────────────────────────────────── */}
      <div className="no-print relative overflow-hidden border-y border-navy-deep/15 bg-turquoise py-3.5 text-navy-deep">
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center gap-6 px-5">
                  <span className="eyebrow whitespace-nowrap text-[0.6rem]">{item}</span>
                  <Star className="h-2.5 w-2.5 fill-navy text-navy" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── The brief ────────────────────────────────────────── */}
      <section id="brief" className="scroll-mt-24">
        <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Kicker>Read this first</Kicker>
              <h2 className="mt-5 max-w-[15ch] font-display text-[clamp(2.4rem,4.4vw,3.7rem)] font-light leading-[1.02] tracking-[-0.03em] text-navy">
                The case, in <em className="italic">short.</em>
              </h2>
              <div className="mt-7 max-w-[38rem] space-y-5 text-pretty text-[0.98rem] leading-relaxed text-ink-soft">
                <p>
                  Somewhere between long shifts, checking in on everyone, and making sure nobody
                  leaves the house hungry, our sister became the kind of person you cannot help but
                  celebrate. So we stopped trying to find a card that said it properly, and built her
                  a case instead.
                </p>
                <p>
                  Four exhibits. A handful of clues. Seven mystery boxes at the end. It is part puzzle,
                  part love letter, and entirely about her.{" "}
                  <strong className="font-semibold text-navy">
                    The good stuff is behind the last locked door.
                  </strong>
                </p>
              </div>

              <div className="mt-9 overflow-hidden rounded-sm border border-ink/15 bg-paper">
                <div className="flex items-center justify-between gap-3 border-b border-ink/10 bg-mist/60 px-5 py-3">
                  <span className="eyebrow text-[0.58rem] text-navy">Charge sheet</span>
                  <Stamp className="rotate-[-3deg] px-2 py-1 text-[0.48rem] text-seal">Pleads loved</Stamp>
                </div>
                <ul className="divide-y divide-ink/10">
                  {[
                    "Making people feel seen, even on her busiest days.",
                    "Excessive dependability. Willingness to show up: unreasonable.",
                    "Being impossible not to love. No remorse shown.",
                  ].map((charge, index) => (
                    <li key={charge} className="flex items-start gap-4 px-5 py-3.5">
                      <span className="mt-0.5 font-mono text-[0.6rem] text-seal">0{index + 1}</span>
                      <span className="text-[0.84rem] leading-relaxed text-ink-soft">{charge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="paper-card paper-grain relative overflow-hidden">
                <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-pearl">
                      <Search className="h-3.5 w-3.5" />
                    </span>
                    <p className="font-display text-lg font-semibold text-navy">Case summary</p>
                  </div>
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-ink-soft/60">
                    EPM–001
                  </span>
                </div>
                <dl className="divide-y divide-ink/10 px-5">
                  {[
                    ["Subject", SUBJECT.fullName],
                    ["Known aliases", SUBJECT.alias],
                    ["Date of incident", SUBJECT.dateOfIncident],
                    ["Classification", SUBJECT.classification],
                    ["Filed by", SUBJECT.filedBy],
                    ["Lead investigator", "Elaine (conflict of interest noted)"],
                    ["Current status", allSolved ? "Case closed · cake pending" : SUBJECT.status],
                  ].map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[0.85fr_1.15fr] gap-3 py-3">
                      <dt className="font-mono text-[0.55rem] uppercase leading-relaxed tracking-[0.12em] text-ink-soft/65">
                        {label}
                      </dt>
                      <dd className="text-[0.8rem] font-semibold leading-relaxed text-navy">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="relative m-4 mt-5 bg-navy px-5 py-6 text-pearl">
                  <Quote className="absolute right-4 top-4 h-7 w-7 text-turquoise/35" />
                  <p className="font-display text-[0.98rem] italic leading-relaxed text-pearl/90">
                    “She notices everything — except, somehow, that we have been planning this for
                    weeks.”
                  </p>
                  <p className="mt-3 font-mono text-[0.53rem] uppercase tracking-[0.16em] text-aqua/80">
                    — The birthday committee
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-sm border border-dashed border-ink/25 px-4 py-3.5">
                <Eye className="h-4 w-4 shrink-0 text-seal" />
                <p className="text-[0.72rem] leading-relaxed text-ink-soft">
                  <strong className="font-semibold text-navy">A note on secrecy:</strong> if you are
                  showing this to Elaine, act extremely normal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <section className="border-y-[3px] border-ink bg-turquoise">
        <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <Kicker>The assignment</Kicker>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,2.9rem)] font-light leading-[1.05] tracking-[-0.025em] text-navy">
                Three steps to the surprise.
              </h2>
            </div>
            <p className="max-w-sm text-[0.82rem] leading-relaxed text-ink-soft">
              Estimated time: one cup of coffee. Difficulty: worth it. Penalty for peeking: gentle
              disappointment.
            </p>
          </div>

          <div className="mt-11 grid gap-5 md:grid-cols-3">
            {HOW_IT_WORKS.map((step, index) => (
              <div
                key={step.number}
                className={cn(
                  "paper-card group relative rounded-sm p-6 transition-transform duration-300 hover:-translate-y-1",
                  index === 1 && "md:translate-y-6",
                )}
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-seal text-pearl">
                    <step.icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                  <span className="font-display text-3xl font-black text-navy/25">{step.number}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-navy">{step.title}</h3>
                <p className="mt-2.5 text-[0.83rem] leading-relaxed text-ink-soft">{step.body}</p>
                {index < HOW_IT_WORKS.length - 1 && (
                  <ArrowRight className="absolute -right-4 top-1/2 hidden h-5 w-5 text-ink/40 md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Exhibits ─────────────────────────────────────────── */}
      <section id="exhibits" className="scroll-mt-24">
        <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Kicker>The exhibits</Kicker>
              <h2 className="mt-5 max-w-[17ch] font-display text-[clamp(2.4rem,4.5vw,3.7rem)] font-light leading-[1.02] tracking-[-0.03em] text-navy">
                Four clues. One very big <em className="italic">surprise.</em>
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-ink-soft/60">
                  Cleared
                </p>
                <p className="font-display text-2xl font-semibold text-navy">{solvedCount} / 4</p>
              </div>
              <div className="h-10 w-px bg-ink/15" />
              <div className="flex gap-1.5">
                {EXHIBITS.map((exhibit) => (
                  <span
                    key={exhibit.id}
                    className={cn(
                      "grid h-7 w-7 place-items-center rounded-full border font-mono text-[0.58rem]",
                      solved[exhibit.id]
                        ? "border-navy bg-navy text-aqua"
                        : "border-ink/20 text-ink-soft/60",
                    )}
                  >
                    {solved[exhibit.id] ? <Check className="h-3 w-3" /> : exhibit.id}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {allSolved && (
            <div className="animate-pop mt-8 flex flex-col items-start justify-between gap-4 rounded-sm border border-turquoise/40 bg-aqua-mist px-5 py-4 sm:flex-row sm:items-center">
              <p className="flex items-center gap-2.5 text-sm font-semibold text-navy">
                <Sparkles className="h-4 w-4 text-seal" />
                Every exhibit is clear. The mystery boxes are waiting.
              </p>
              <button onClick={() => onNavigate("reveal")} className="btn btn-primary py-2.5 text-[0.78rem]">
                Open the boxes
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            {EXHIBITS.map((exhibit) => {
              const isSolved = Boolean(solved[exhibit.id]);
              const icons = [Search, KeyRound, PenLine, Fingerprint] as const;
              const Icon = icons[exhibit.id - 1];
              return (
                <button
                  key={exhibit.id}
                  onClick={() => onExhibit(exhibit.id)}
                  className={cn(
                    "group relative overflow-hidden rounded-sm border p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0_color-mix(in_srgb,var(--color-ink)_18%,transparent)]",
                    exhibit.id % 2 === 1 ? "md:col-span-7" : "md:col-span-5",
                    isSolved
                      ? "border-navy/20 bg-navy text-pearl"
                      : "paper-card border-ink/15 bg-paper",
                  )}
                >
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <div
                      className={cn(
                        "absolute -right-16 -top-16 h-44 w-44 rounded-full blur-3xl",
                        isSolved ? "bg-turquoise/20" : "bg-turquoise/15",
                      )}
                    />
                  </div>

                  <div className="relative flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "font-display text-[2.6rem] font-light leading-none tracking-tight",
                        isSolved ? "text-pearl/30" : "text-navy/20",
                      )}
                    >
                      0{exhibit.id}
                    </span>
                    <div className="flex items-center gap-2">
                      {isSolved ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-aqua/50 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-aqua">
                          <Check className="h-2.5 w-2.5" /> Cleared
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-2.5 py-1 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-ink-soft/70">
                          Unopened
                        </span>
                      )}
                      <span
                        className={cn(
                          "grid h-9 w-9 place-items-center rounded-full border transition-colors",
                          isSolved
                            ? "border-turquoise/40 bg-turquoise/15 text-aqua"
                            : "border-ink/15 bg-pearl text-navy group-hover:bg-mist",
                        )}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                    </div>
                  </div>

                  <p
                    className={cn(
                      "eyebrow relative mt-5 text-[0.55rem]",
                      isSolved ? "text-aqua/70" : "text-seal/80",
                    )}
                  >
                    {exhibit.category}
                  </p>
                  <h3
                    className={cn(
                      "relative mt-2 font-display text-[1.65rem] font-semibold tracking-[-0.015em]",
                      isSolved ? "text-pearl" : "text-navy",
                    )}
                  >
                    Exhibit 0{exhibit.id} — {exhibit.title}
                  </h3>
                  <p
                    className={cn(
                      "relative mt-2.5 max-w-[38ch] text-[0.84rem] leading-relaxed",
                      isSolved ? "text-pearl/65" : "text-ink-soft",
                    )}
                  >
                    {exhibit.blurb}
                  </p>

                  <div
                    className={cn(
                      "relative mt-6 flex items-center justify-between border-t pt-4",
                      isSolved ? "border-pearl/15" : "border-ink/10",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[0.53rem] uppercase tracking-[0.12em]",
                        isSolved ? "text-aqua/80" : "text-ink-soft/65",
                      )}
                    >
                      {isSolved ? "Cleared · logged" : `${exhibit.difficulty} · ${exhibit.time}`}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 text-[0.72rem] font-bold",
                        isSolved ? "text-aqua" : "text-navy",
                      )}
                    >
                      {isSolved ? "Review exhibit" : "Open exhibit"}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Quote strip ──────────────────────────────────────── */}
      <section className="border-y-[3px] border-ink bg-navy-deep">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center md:py-20">
          <CakeSlice className="mx-auto h-5 w-5 text-turquoise" strokeWidth={1.6} />
          <p className="mx-auto mt-5 max-w-3xl text-balance font-display text-[clamp(1.6rem,3.2vw,2.5rem)] font-light italic leading-[1.22] tracking-[-0.02em] text-pearl">
            “The greatest mystery was never the passcode. It is how she manages to do it all — and
            still ask if everyone else has eaten.”
          </p>
          <p className="eyebrow mt-6 text-[0.56rem] text-aqua/75">Family statement · taken under oath</p>
        </div>
      </section>

      {/* ── Evidence board ───────────────────────────────────── */}
      <section id="evidence" className="scroll-mt-24 bg-pearl">
        <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Kicker>From the evidence locker</Kicker>
              <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2.4rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.03em] text-navy">
                The evidence so <em className="italic">far.</em>
              </h2>
            </div>
            <p className="max-w-sm text-[0.85rem] leading-relaxed text-ink-soft">
              Pinned, annotated, and taken extremely seriously by everyone except the subject of the
              investigation.
            </p>
          </div>

          <div className="board-grid paper-grain relative mt-10 overflow-hidden rounded-sm border border-navy-deep/40 px-5 py-12 shadow-[0_30px_60px_-40px_color-mix(in_srgb,var(--color-navy-deep)_80%,transparent)] sm:px-8 md:px-12 md:py-16">
            <svg
              className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
              viewBox="0 0 1000 560"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="thread-path" d="M170 90 C 330 150, 410 210, 500 300" />
              <path className="thread-path" d="M500 300 C 650 250, 730 200, 845 260" />
              <path className="thread-path" d="M170 90 C 250 280, 360 390, 720 455" />
              <path className="thread-path" d="M500 300 C 540 390, 610 430, 720 455" />
            </svg>

            <div className="relative grid gap-12 md:grid-cols-12 md:items-start md:gap-6">
              <figure className="relative mx-auto w-full max-w-[280px] rotate-[-3deg] bg-paper p-3 pb-11 shadow-[0_22px_40px_-22px_rgba(0,0,0,0.6)] md:col-span-4 md:mt-10">
                <span className="absolute -top-2 left-1/2 z-10 -translate-x-1/2">
                  <Pin />
                </span>
                <span className="absolute -right-3 top-1/3 h-6 w-20 rotate-[80deg] bg-tape/80 shadow-sm" />
                <CasePhoto
                  src={PHOTOS.boardA.src}
                  alt={PHOTOS.boardA.alt}
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="absolute inset-x-3 bottom-2.5 flex items-baseline justify-between gap-2">
                  <span className="font-display text-[0.78rem] italic text-navy/80">
                    {PHOTOS.boardA.caption}
                  </span>
                  <span className="font-mono text-[0.45rem] uppercase tracking-[0.12em] text-ink-soft/65">
                    Exh. A
                  </span>
                </figcaption>
              </figure>

              <div className="mx-1 rotate-[1deg] bg-pearl px-6 py-7 shadow-[0_22px_40px_-24px_rgba(0,0,0,0.55)] md:col-span-4 md:mt-0">
                <span className="absolute" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-seal">
                    Case note · 03
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-seal/80" />
                </div>
                <p className="mt-4 font-display text-[1.25rem] font-medium leading-snug text-navy">
                  Suspect is known to make people feel seen. Approach with cake.
                </p>
                <p className="mt-4 text-[0.78rem] leading-relaxed text-ink-soft">
                  Witnesses describe a woman who notices the small things, keeps her promises, and has
                  never once let a phone call go unanswered.
                </p>
                <p className="mt-5 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-ink-soft/60">
                  Signed — the birthday committee
                </p>
                <div className="mt-5 border-t border-dashed border-ink/25 pt-4">
                  <Stamp className="rotate-[-4deg] px-2 py-1 text-[0.52rem] text-navy">
                    Highly credible
                  </Stamp>
                </div>
              </div>

              <div className="md:col-span-4">
                <figure className="relative mx-auto w-full max-w-[300px] rotate-[2.5deg] bg-paper p-3 pb-11 shadow-[0_22px_40px_-22px_rgba(0,0,0,0.6)] md:max-w-none">
                  <span className="absolute -top-2 left-1/2 z-10 -translate-x-1/2">
                    <Pin />
                  </span>
                  <CasePhoto
                    src={PHOTOS.boardB.src}
                    alt={PHOTOS.boardB.alt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="absolute inset-x-3 bottom-2.5 flex items-baseline justify-between gap-2">
                    <span className="font-display text-[0.78rem] italic text-navy/80">
                      {PHOTOS.boardB.caption}
                    </span>
                    <span className="font-mono text-[0.45rem] uppercase tracking-[0.12em] text-ink-soft/65">
                      Exh. B
                    </span>
                  </figcaption>
                </figure>
                <div className="mx-auto mt-6 w-fit rotate-[-2deg] bg-aqua px-5 py-3 text-center shadow-md">
                  <p className="font-display text-[0.95rem] italic text-navy">
                    Four clues. One conclusion.
                  </p>
                  <p className="mt-1 font-mono text-[0.48rem] uppercase tracking-[0.16em] text-navy/60">
                    She is loved beyond measure
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-12 flex flex-col items-start justify-between gap-4 border-t border-pearl/15 pt-6 sm:flex-row sm:items-center">
              <p className="flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-pearl/60">
                <LockKeyhole className="h-3.5 w-3.5 text-aqua" />
                The rest is sealed until every exhibit is cleared.
              </p>
              <button onClick={() => onNavigate("investigation")} className="btn btn-primary py-2.5 text-[0.78rem]">
                Examine the exhibits
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mystery boxes CTA ─────────────────────────────── */}
      <section className="relative overflow-hidden border-t-[3px] border-ink bg-flamingo">
        <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative mx-auto w-full max-w-[400px]">
              <div className="absolute inset-6 rounded-full bg-turquoise/20 blur-3xl" />
              <div className="animate-floaty relative" style={{ "--float-rotate": "-2deg" } as CSSProperties}>
                <MysteryBoxesCard />
              </div>
            </div>
            <div>
              <Kicker>Almost there</Kicker>
              <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,4.6vw,3.8rem)] font-light leading-[1.02] tracking-[-0.03em] text-navy">
                The last surprise is <em className="italic">boxed up.</em>
              </h2>
              <p className="mt-5 max-w-lg text-pretty text-[0.95rem] leading-relaxed text-ink-soft">
                Seven mystery boxes. Six photographs of her. One message that took us weeks to
                write. Open them one by one — the final box is the one that matters.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button onClick={() => onNavigate("investigation")} className="btn btn-primary">
                  {allSolved ? "Open the mystery boxes" : "Start with Exhibit 01"}
                  <ArrowRight className="h-4 w-4" />
                </button>
                {allSolved && (
                  <button onClick={() => onNavigate("reveal")} className="btn btn-outline">
                    Skip to the celebration
                  </button>
                )}
              </div>
              <p className="mt-6 flex items-center gap-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-ink-soft/60">
                <Eye className="h-3.5 w-3.5 text-seal" />
                Spoiler policy: you earned it. That&rsquo;s the whole point.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </main>
  );
}

function MysteryBoxesCard() {
  return (
    <div className="relative px-2 pb-6 pt-10">
      <div className="flex items-end justify-center gap-3">
        {[0, 1, 2].map((i) => {
          const isFinal = i === 2;
          return (
            <div
              key={i}
              className={cn(
                "relative rounded-md shadow-[0_18px_30px_-18px_color-mix(in_srgb,var(--color-navy-deep)_60%,transparent)]",
                isFinal ? "h-36 w-28" : "h-28 w-24",
              )}
            >
              <div
                className={cn(
                  "absolute inset-0 rounded-md",
                  isFinal
                    ? "bg-gradient-to-br from-aqua via-turquoise to-turquoise-rich"
                    : "bg-gradient-to-br from-navy-mid to-navy",
                )}
              >
                <div
                  className={cn(
                    "absolute inset-y-0 left-[22%] w-4 -translate-x-1/2",
                    isFinal ? "box-ribbon-dark" : "box-ribbon",
                  )}
                />
              </div>
              <div
                className={cn(
                  "absolute inset-x-0 top-0 h-[26%] rounded-t-md",
                  isFinal ? "bg-turquoise-rich" : "bg-navy-deep",
                )}
              >
                <div
                  className={cn(
                    "absolute inset-y-0 left-[22%] w-4 -translate-x-1/2",
                    isFinal ? "box-ribbon-dark" : "box-ribbon",
                  )}
                />
              </div>
              <span className={cn("absolute left-1/2 top-[40%] -translate-x-1/2 font-mono text-[0.55rem] font-semibold tracking-[0.2em]", isFinal ? "text-navy-deep" : "text-pearl")}>
                {isFinal ? "FINAL" : `0${i + 1}`}
              </span>
            </div>
          );
        })}
      </div>
      <div className="absolute -right-1 top-2 rotate-[8deg] bg-seal px-3 py-2 font-mono text-[0.5rem] uppercase leading-tight tracking-[0.14em] text-pearl shadow-lg">
        Top secret
        <br />
        Do not shake
      </div>
      <div className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap border border-ink/15 bg-paper px-3 py-2 shadow-md">
        <PoliceBadge className="h-4 w-auto text-navy" />
        <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-ink-soft/65">
          Ref. EPM–001 / Birthday
        </p>
      </div>
    </div>
  );
}
