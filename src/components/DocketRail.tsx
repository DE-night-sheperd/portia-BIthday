import { PHOTOS, SUBJECT } from "../lib/data";
import { CasePhoto, PoliceBadge, Stamp } from "./ui";

export function DocketRail() {
  return (
    <aside className="docket-rail sticky top-0 hidden h-screen w-[248px] shrink-0 self-start lg:flex xl:w-[292px]">
      <div className="relative flex h-full w-full flex-col px-6 py-8 xl:px-8">
        <span className="docket-spine-edge" aria-hidden="true" />

        <div className="flex items-center gap-2.5">
          <PoliceBadge className="h-9 w-auto text-seal" />
          <p className="font-mono text-[0.5rem] uppercase leading-tight tracking-[0.14em] text-ink-soft/75">
            Republic of South Africa
            <br />
            Heart Division
          </p>
        </div>

        <div className="mt-9">
          <p className="eyebrow text-seal">Case file</p>
          <p className="mt-3 font-display text-[3.4rem] font-black leading-[0.8] tracking-[-0.06em] text-navy xl:text-[4rem]">
            EPM
            <br />
            001
          </p>
          <p className="mt-3 font-mono text-[0.52rem] uppercase tracking-[0.16em] text-ink-soft/70">
            Birthday investigation
          </p>
        </div>

        <div className="mt-8 rotate-[-1.4deg] border-2 border-ink bg-paper p-3 shadow-[4px_4px_0_var(--color-ink)]">
          <div className="relative">
            <CasePhoto
              src={PHOTOS.dossier.src}
              alt={PHOTOS.dossier.alt}
              eager
              className="aspect-[4/5] w-full border border-ink/20 object-cover"
            />
            <span className="absolute -left-1.5 -top-1.5 h-4 w-12 rotate-[-6deg] bg-tape/90 shadow-sm" />
            <span className="absolute -right-1.5 -top-1.5 h-4 w-10 rotate-[5deg] bg-tape/90 shadow-sm" />
          </div>
          <p className="mt-2 font-mono text-[0.42rem] uppercase tracking-[0.14em] text-ink-soft/60">
            Subject photo · Exhibit A
          </p>
        </div>

        <div className="mt-6">
          <p className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-seal">Subject</p>
          <p className="mt-1 font-display text-[1.1rem] font-bold leading-tight text-navy">
            {SUBJECT.fullName}
          </p>
          <p className="mt-1 text-[0.7rem] leading-relaxed text-ink-soft">
            Detective · sister · legend
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Stamp className="rotate-[-5deg] text-seal">Top secret</Stamp>
          <Stamp className="rotate-[3deg] text-navy">Eyes only</Stamp>
        </div>

        <div className="mt-auto pt-8">
          <div className="rounded-t-sm border-2 border-b-0 border-ink/40 bg-folder/80 px-4 pb-6 pt-3">
            <p className="font-mono text-[0.44rem] uppercase tracking-[0.16em] text-ink-soft/60">
              Return to
            </p>
            <p className="mt-1 font-display text-[0.9rem] font-bold leading-tight text-navy">
              The Mashego family
            </p>
            <p className="mt-1 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-ink-soft/55">
              If found, please add cake.
            </p>
          </div>
          <div className="flex items-center justify-between">
            <p className="font-mono text-[0.42rem] uppercase tracking-[0.14em] text-ink-soft/50">
              Property of the birthday dept.
            </p>
            <div className="wax-seal h-10 w-10 text-[0.6rem]">EPM</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
