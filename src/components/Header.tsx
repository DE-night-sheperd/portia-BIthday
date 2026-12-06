import { useState } from "react";
import { ArrowUpRight, Lock, Menu, X } from "lucide-react";
import { cn } from "../utils/cn";
import { PoliceBadge } from "./ui";
import type { Page } from "../lib/types";

type HeaderProps = {
  page: Page;
  solvedCount: number;
  onNavigate: (page: Page) => void;
  onSection: (section: string) => void;
};

export function Header({ page, solvedCount, onNavigate, onSection }: HeaderProps) {
  const [open, setOpen] = useState(false);

  const go = (target: Page) => {
    setOpen(false);
    onNavigate(target);
  };

  const section = (id: string) => {
    setOpen(false);
    onSection(id);
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b-[3px] border-ink bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between gap-6 px-5 md:px-8">
        <button
          onClick={() => go("briefing")}
          className="group flex items-center gap-3 text-left"
          aria-label="Case File EPM-001 — go to the briefing"
        >
          <PoliceBadge className="h-10 w-auto text-seal transition-transform duration-300 group-hover:-rotate-3" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.45rem] font-extrabold tracking-[-0.04em] text-navy">
              Case File
            </span>
            <span className="eyebrow mt-1 text-[0.55rem] text-ink-soft">EPM–001 · Birthday</span>
          </span>
        </button>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          <button
            onClick={() => section("brief")}
            className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-seal"
          >
            The brief
          </button>
          <button
            onClick={() => section("exhibits")}
            className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-seal"
          >
            Exhibits
          </button>
          <button
            onClick={() => section("evidence")}
            className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-seal"
          >
            Evidence board
          </button>
          <button
            onClick={() => go("investigation")}
            className={cn(
              "flex items-center gap-1.5 font-mono text-[0.62rem] font-bold uppercase tracking-[0.14em] transition-colors hover:text-seal",
              page === "investigation" ? "text-seal" : "text-ink-soft",
            )}
          >
            Case files
            <span className="rounded-full border border-ink/30 bg-mist px-1.5 py-0.5 font-mono text-[0.55rem] text-navy">
              {solvedCount}/4
            </span>
          </button>
          <button
            onClick={() => go("reveal")}
            className="flex items-center gap-1.5 font-mono text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-seal"
          >
            <Lock className="h-3 w-3" strokeWidth={2} />
            The reveal
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => go(solvedCount === 4 ? "reveal" : "investigation")}
            className="btn btn-primary hidden sm:inline-flex"
          >
            {solvedCount === 4 ? "Open the boxes" : page === "investigation" ? "Back to the file" : "Open the case"}
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
          </button>
          <button
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 text-navy lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-pearl px-5 pb-6 pt-3 lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {[
              { label: "The brief", action: () => section("brief") },
              { label: "The exhibits", action: () => section("exhibits") },
              { label: "Evidence board", action: () => section("evidence") },
              { label: "Case files", action: () => go("investigation") },
              { label: "The reveal", action: () => go("reveal") },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className="border-b border-ink/10 py-3 text-left font-display text-xl text-navy"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-5 flex items-center justify-between">
            <span className="eyebrow text-[0.6rem] text-ink-soft">Investigation progress</span>
            <span className="font-mono text-xs text-navy">{solvedCount} of 4 exhibits cleared</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-mist">
            <div
              className="h-full rounded-full bg-turquoise transition-all duration-700"
              style={{ width: `${(solvedCount / 4) * 100}%` }}
            />
          </div>
        </div>
      )}
    </header>
  );
}
