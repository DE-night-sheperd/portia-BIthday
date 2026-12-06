import type { CSSProperties } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  CakeSlice,
  Heart,
  Mail,
  Music,
  Pause,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { FINDINGS, PHOTOS, SUBJECT } from "../lib/data";
import { useBirthdayTune, useConfetti } from "../lib/hooks";
import type { Page } from "../lib/types";
import { cn } from "../utils/cn";
import { Footer } from "./Footer";
import { CasePhoto, Kicker, Pin, PoliceBadge } from "./ui";
import { MysteryBoxes } from "./MysteryBoxes";

type RevealProps = {
  onNavigate: (page: Page) => void;
  onReplay: () => void;
  onSection: (section: string) => void;
};

export function Reveal({ onNavigate, onReplay, onSection }: RevealProps) {
  const confetti = useConfetti(84);
  const { isPlaying, toggle } = useBirthdayTune();

  const scrollToBoxes = () => {
    document.getElementById("mystery-boxes")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main>
      <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
        {confetti.map((piece, index) => (
          <span
            key={index}
            className="confetti-piece"
            style={
              {
                left: piece.left,
                width: piece.size,
                height: piece.round ? piece.size : `calc(${piece.size} * 1.7)`,
                backgroundColor: piece.color,
                borderRadius: piece.round ? "999px" : "1px",
                "--fall-duration": piece.duration,
                "--fall-delay": piece.delay,
                "--drift": piece.drift,
                "--spin": piece.spin,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Top bar */}
      <header className="no-print sticky top-0 z-50 border-b border-pearl/10 bg-navy-deep/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-4 px-5 md:px-8">
          <button
            onClick={() => onNavigate("briefing")}
            className="group flex items-center gap-3 text-left text-pearl"
          >
            <PoliceBadge className="h-10 w-auto text-navy-mid" />
            <span>
              <span className="block font-display text-[1.15rem] font-semibold leading-none sm:text-[1.3rem]">
                Case closed
              </span>
              <span className="mt-1 hidden font-mono text-[0.5rem] uppercase tracking-[0.16em] text-aqua/70 sm:block">
                EPM–001 · The birthday file
              </span>
            </span>
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-pressed={isPlaying}
              className="hidden items-center gap-2 rounded-full border border-pearl/25 px-3.5 py-2 font-mono text-[0.52rem] uppercase tracking-[0.12em] text-pearl/75 transition-colors hover:bg-pearl/10 sm:inline-flex"
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Music className="h-3 w-3" />}
              {isPlaying ? "Pause the tune" : "Play the tune"}
            </button>
            <button
              onClick={() => onNavigate("briefing")}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-turquoise px-3 py-2 text-[0.68rem] font-bold text-navy-deep transition-colors hover:bg-aqua sm:px-3.5 sm:text-[0.72rem]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Case file
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="docket-hero paper-grain relative overflow-hidden pb-20 pt-12 text-pearl md:pb-24 md:pt-16">
        <div className="absolute inset-0 opacity-[0.16] [background-image:radial-gradient(var(--color-aqua)_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-turquoise/15 blur-[110px]" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-turquoise/10 blur-[110px]" />
        <div className="absolute right-10 top-10 hidden h-40 w-40 rounded-full border border-pearl/10 md:block" />
        <div className="absolute right-24 top-24 hidden h-24 w-24 rounded-full border border-pearl/10 md:block" />

        <div className="relative mx-auto max-w-[1320px] px-5 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Kicker light>Case closed · the surprise is out</Kicker>
            <span className="sticker rotate-2 border-aqua/70 bg-turquoise text-ink shadow-[3px_3px_0_var(--color-aqua)]">
              Verdict: loved beyond measure
            </span>
          </div>

          <div className="mt-10 grid gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:items-center">
            <div className="reveal-up">
              <h1 className="font-display text-[clamp(3rem,7vw,6.2rem)] font-light leading-[0.9] tracking-[-0.04em] text-pearl">
                Happy
                <br />
                birthday,
                <br />
                <em className="font-semibold italic text-aqua">Elaine.</em>
              </h1>

              <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-aqua/75">
                {SUBJECT.fullName} · detective · sister · legend
              </p>

              <p className="mt-5 max-w-lg text-pretty text-[0.98rem] leading-relaxed text-pearl/65">
                The investigation is officially closed. Four exhibits, seven mystery boxes, and a
                conclusion nobody can appeal: you are extraordinarily loved — not just today, but
                every ordinary day in between.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button onClick={scrollToBoxes} className="btn btn-primary">
                  Open the mystery boxes
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button onClick={toggle} className="btn btn-ghost-light sm:hidden">
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Music className="h-4 w-4" />}
                  {isPlaying ? "Pause" : "Birthday tune"}
                </button>
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-pearl/15 pt-5">
                {[
                  ["Case status", "Closed"],
                  ["Evidence", "Unanimous"],
                  ["Sentence", "Cake"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-pearl/65">
                      {label}
                    </dt>
                    <dd className="mt-1 font-display text-[1.05rem] font-semibold text-aqua">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Polaroid collage */}
            <div className="relative mx-auto w-full max-w-[440px] pb-24">
              <div className="relative rotate-[-2deg] border border-pearl/20 bg-paper p-3 pb-12 shadow-[0_35px_70px_-30px_rgba(0,0,0,0.8)]">
                <span className="absolute -top-3 left-8 h-7 w-24 rotate-[-5deg] bg-tape/90 shadow-sm" />
                <span className="absolute -top-3 right-8 h-7 w-20 rotate-[4deg] bg-tape/90 shadow-sm" />
                <CasePhoto
                  src={PHOTOS.hero.src}
                  alt={PHOTOS.hero.alt}
                  eager
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2">
                  <p className="font-display text-[1rem] italic text-navy/80">
                    The birthday girl, off duty.
                  </p>
                  <p className="font-mono text-[0.45rem] uppercase tracking-[0.12em] text-ink-soft/60">
                    Exh. B
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-3 w-[160px] rotate-[4deg] bg-aqua p-3 shadow-[0_18px_35px_-18px_rgba(0,0,0,0.7)] sm:-left-8 sm:w-[190px]">
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2">
                  <Pin />
                </span>
                <p className="font-mono text-[0.45rem] uppercase tracking-[0.14em] text-navy/50">
                  Final case note
                </p>
                <p className="mt-1 font-display text-[0.9rem] italic leading-snug text-navy">
                  “Guilty of being deeply loved.”
                </p>
              </div>

              <div className="absolute -right-2 top-6 z-20 rotate-[9deg] border-[3px] border-seal/80 bg-pearl/90 px-4 py-2 text-center font-mono text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-seal shadow-lg sm:-right-5">
                Case closed
                <span className="mt-0.5 block text-[0.42rem] font-normal tracking-[0.14em] text-seal/70">
                  Birthday division
                </span>
              </div>

              <div className="absolute -right-2 bottom-20 z-20 h-14 w-14 sm:-right-4">
                <div className="wax-seal h-full w-full text-base">EPM</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Birthday marquee */}
      <div className="no-print overflow-hidden border-b border-navy/20 bg-turquoise py-2.5 text-navy-deep">
        <div className="animate-marquee flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center">
              {Array.from({ length: 4 }).map((_, index) => (
                <span
                  key={`${copy}-${index}`}
                  className="flex items-center gap-5 whitespace-nowrap px-5 font-mono text-[0.58rem] uppercase tracking-[0.2em]"
                >
                  Happy birthday, Elaine Portia Mashego
                  <Star className="h-2.5 w-2.5 fill-navy text-navy" />
                  Case closed
                  <Star className="h-2.5 w-2.5 fill-navy text-navy" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Findings */}
      <section className="bg-pearl">
        <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Kicker>The official findings</Kicker>
              <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2.3rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.03em] text-navy">
                The evidence was never in <em className="italic">question.</em>
              </h2>
            </div>
            <p className="max-w-sm text-[0.85rem] leading-relaxed text-ink-soft">
              Submitted to the record by the people who know you best, and signed off without a
              single objection.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {FINDINGS.map((finding, index) => {
              const icons = [ShieldCheck, Heart, Sparkles] as const;
              const Icon = icons[index];
              return (
                <article
                  key={finding.label}
                  className={cn(
                    "paper-card relative rounded-sm p-6",
                    index === 1 ? "md:translate-y-5 md:-rotate-1" : index === 2 ? "md:rotate-1" : "md:-rotate-1",
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-turquoise/40 bg-turquoise/10 text-navy">
                      <Icon className="h-4 w-4" strokeWidth={1.7} />
                    </span>
                    <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-seal">
                      {finding.label}
                    </span>
                  </div>
                  <h3 className="mt-6 max-w-[18ch] font-display text-[1.45rem] font-semibold leading-snug text-navy">
                    {finding.title}
                  </h3>
                  <p className="mt-3 text-[0.83rem] leading-relaxed text-ink-soft">{finding.body}</p>
                  <div className="mt-5 flex items-center gap-1 text-teal-ink">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="h-2.5 w-2.5 fill-teal-ink" />
                    ))}
                    <span className="ml-2 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-ink-soft/50">
                      Exhibit of character
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <MysteryBoxes />

      {/* Record */}
      <section className="bg-pearl">
        <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
            <div className="relative mx-auto w-full max-w-[420px] rotate-[1.5deg] border border-ink/15 bg-paper p-3 pb-12 shadow-[0_28px_55px_-32px_color-mix(in_srgb,var(--color-navy-deep)_55%,transparent)]">
              <span className="absolute -top-3 left-10 h-7 w-24 rotate-[-4deg] bg-tape/85 shadow-sm" />
              <CasePhoto
                src={PHOTOS.record.src}
                alt={PHOTOS.record.alt}
                className="aspect-[4/5] w-full border border-ink/10 object-cover"
              />
              <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2">
                <p className="font-display text-[0.95rem] italic text-navy/80">
                  The detective, on duty.
                </p>
                <p className="font-mono text-[0.45rem] uppercase tracking-[0.12em] text-ink-soft/60">
                  Exh. A
                </p>
              </div>
            </div>

            <div>
              <Kicker>For the record</Kicker>
              <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.2rem,4.2vw,3.4rem)] font-light leading-[1.02] tracking-[-0.03em] text-navy">
                A few things the file cannot <em className="italic">measure.</em>
              </h2>
              <p className="mt-4 max-w-lg text-[0.9rem] leading-relaxed text-ink-soft">
                Beyond the badge, beyond the early shifts and the long ones — this is the evidence we
                keep closest.
              </p>
              <ul className="mt-7 divide-y divide-ink/10 border-y border-ink/10">
                {[
                  {
                    title: "The way you show up",
                    body: "For the celebrations, yes. But mostly for the difficult days, when showing up is harder.",
                  },
                  {
                    title: "The way you listen",
                    body: "Properly. Patiently. Like whatever someone is saying is the most important case in the room.",
                  },
                  {
                    title: "The way you make us proud",
                    body: "Not only for what you do, but for who you keep choosing to be while you do it.",
                  },
                ].map((item, index) => (
                  <li key={item.title} className="flex gap-4 py-4">
                    <span className="mt-1 font-mono text-[0.58rem] text-seal">0{index + 1}</span>
                    <div>
                      <p className="font-display text-[1.15rem] font-semibold text-navy">{item.title}</p>
                      <p className="mt-1 text-[0.8rem] leading-relaxed text-ink-soft">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-ink-soft/60">
                <CakeSlice className="h-3.5 w-3.5 text-seal" />
                Further evidence available at the party
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="paper-grain relative overflow-hidden bg-navy-deep py-20 text-pearl md:py-24">
        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(var(--color-aqua)_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-turquoise/15 blur-[100px]" />
        <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
          <div className="mx-auto w-fit">
            <PoliceBadge className="h-14 w-auto text-navy-mid" />
          </div>
          <p className="eyebrow mt-6 text-[0.56rem] text-aqua/80">Signed, sealed, celebrated</p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] font-light leading-[1.02] tracking-[-0.03em]">
            Case closed. <em className="italic text-aqua">Cake opened.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-[0.9rem] leading-relaxed text-pearl/60">
            Thank you for being the kind of person who makes everyone else feel like the most
            important person in the room. Today, the room is yours.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button onClick={scrollToBoxes} className="btn btn-primary">
              <Mail className="h-4 w-4" />
              Open the boxes again
            </button>
            <button onClick={onReplay} className="btn btn-ghost-light">
              <RotateCcw className="h-4 w-4" />
              Re-run the investigation
            </button>
            <button
              onClick={() => onNavigate("briefing")}
              className="inline-flex items-center gap-1.5 px-2 py-2 font-mono text-[0.54rem] uppercase tracking-[0.12em] text-pearl/45 transition-colors hover:text-aqua"
            >
              Back to the brief
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
          <div className="mx-auto mt-10 flex max-w-md items-center justify-center gap-2 border-t border-pearl/10 pt-5 font-mono text-[0.48rem] uppercase tracking-[0.16em] text-pearl/35">
            <Heart className="h-3 w-3 fill-seal text-seal" />
            One very loved detective · one very happy birthday
            <Heart className="h-3 w-3 fill-seal text-seal" />
          </div>
        </div>
      </section>

      <Footer onNavigate={onNavigate} onSection={onSection} />
    </main>
  );
}
