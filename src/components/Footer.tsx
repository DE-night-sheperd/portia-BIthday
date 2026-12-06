import { ArrowUpRight, Heart } from "lucide-react";
import { PoliceBadge, Dot } from "./ui";
import type { Page } from "../lib/types";

type FooterProps = {
  onNavigate: (page: Page) => void;
  onSection?: (section: string) => void;
};

export function Footer({ onNavigate, onSection }: FooterProps) {
  return (
    <footer className="no-print paper-grain relative overflow-hidden bg-navy-deep text-pearl/75">
      <div className="caution-stripe h-2.5 w-full" />
      <div className="mx-auto max-w-[1320px] px-5 pb-10 pt-16 md:px-8 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <div className="flex items-center gap-3 text-aqua">
              <PoliceBadge className="h-12 w-auto text-seal" />
              <div>
                <p className="font-display text-2xl font-semibold leading-none text-pearl">
                  Case File EPM–001
                </p>
                <p className="eyebrow mt-2 text-[0.58rem] text-pearl/50">
                  Filed with love · The Mashego family
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-pearl/60">
              A small, unofficial investigation into someone who makes the world better just by being
              in it.
            </p>
            <div className="mt-6 flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.18em] text-pearl/45">
              <Dot className="bg-turquoise" />
              Subject: Elaine Portia Mashego
            </div>
          </div>

          <div>
            <p className="eyebrow text-[0.6rem] text-aqua/70">The investigation</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onSection?.("brief")}
                  className="transition-colors hover:text-aqua"
                >
                  The case brief
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("investigation")}
                  className="transition-colors hover:text-aqua"
                >
                  The four exhibits
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSection?.("evidence")}
                  className="transition-colors hover:text-aqua"
                >
                  Evidence board
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("reveal")}
                  className="group flex items-center gap-1.5 transition-colors hover:text-aqua"
                >
                  The mystery boxes
                  <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-[0.6rem] text-aqua/70">Small print</p>
            <p className="mt-4 text-xs leading-relaxed text-pearl/45">
              Fan-made with affection. Not an official South African Police Service website, and no
              actual cakes were harmed. Any resemblance to real detectives is entirely intentional.
            </p>
            <p className="mt-4 font-mono text-[0.62rem] leading-relaxed text-pearl/35">
              CASE STATUS: CLOSED
              <br />
              CAKE STATUS: TEMPORARY
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-pearl/10 pt-6 text-[0.7rem] text-pearl/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} The Mashego family. All clues reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="h-3 w-3 fill-seal text-seal" /> for a very good detective.
          </p>
        </div>
      </div>
    </footer>
  );
}
