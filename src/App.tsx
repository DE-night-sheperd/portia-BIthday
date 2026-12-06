import { useCallback, useEffect, useState } from "react";
import { RotateCcw, ShieldAlert, X } from "lucide-react";
import { Header } from "./components/Header";
import { DocketRail } from "./components/DocketRail";
import { Briefing } from "./components/Briefing";
import { Investigation } from "./components/Investigation";
import { Reveal } from "./components/Reveal";
import { EXHIBITS } from "./lib/data";
import { useLocalStorage } from "./lib/hooks";
import type { Page, SolvedMap } from "./lib/types";
import { PoliceBadge } from "./components/ui";

const PAGE_TITLES: Record<Page, string> = {
  briefing: "Case File EPM-001 — A Birthday Investigation for Elaine",
  investigation: "The Case Room — Case File EPM-001",
  reveal: "Happy Birthday, Elaine — Case Closed",
};

function pageFromHash(): Page {
  const hash = window.location.hash.replace("#", "");
  return hash === "investigation" || hash === "reveal" ? hash : "briefing";
}

export default function App() {
  const [page, setPage] = useState<Page>(() => pageFromHash());
  const [activeExhibit, setActiveExhibit] = useState(1);
  const [showReset, setShowReset] = useState(false);
  const [solved, setSolved] = useLocalStorage<SolvedMap>("epm-case-progress-v1", {});

  const solvedCount = EXHIBITS.filter((exhibit) => solved[exhibit.id]).length;

  const navigate = useCallback((next: Page) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
    try {
      const base = window.location.pathname + window.location.search;
      window.history.replaceState(null, "", next === "briefing" ? base : `${base}#${next}`);
    } catch {
      // History is not essential to the investigation.
    }
  }, []);

  const goToSection = useCallback(
    (section: string) => {
      if (page !== "briefing") {
        setPage("briefing");
        try {
          const base = window.location.pathname + window.location.search;
          window.history.replaceState(null, "", base);
        } catch {
          // no-op
        }
        window.setTimeout(() => {
          document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
        return;
      }
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [page],
  );

  const openExhibit = useCallback(
    (id: number) => {
      setActiveExhibit(id);
      navigate("investigation");
    },
    [navigate],
  );

  const solveExhibit = useCallback(
    (id: number) => {
      setSolved((current) => (current[id] ? current : { ...current, [id]: true }));
    },
    [setSolved],
  );

  const replay = useCallback(() => {
    setSolved({});
    setActiveExhibit(1);
    setShowReset(false);
    navigate("investigation");
  }, [navigate, setSolved]);

  useEffect(() => {
    document.title = PAGE_TITLES[page];
  }, [page]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "briefing" || hash === "investigation" || hash === "reveal") setPage(hash);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (!showReset) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowReset(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showReset]);

  return (
    <div className="min-h-screen bg-navy-deep">
      <div className="docket-spread relative mx-auto flex min-h-screen w-full max-w-[1800px]">
        <DocketRail />
        <div className="docket-main relative flex min-w-0 flex-1 flex-col border-l-[6px] border-seal lg:border-l-0">
          {page !== "reveal" && (
            <Header
              page={page}
              solvedCount={solvedCount}
              onNavigate={navigate}
              onSection={goToSection}
            />
          )}

          <div key={page} className="page-enter flex-1">
        {page === "briefing" && (
          <Briefing
            solved={solved}
            solvedCount={solvedCount}
            onNavigate={navigate}
            onExhibit={openExhibit}
          />
        )}

        {page === "investigation" && (
          <Investigation
            solved={solved}
            solvedCount={solvedCount}
            onSolve={solveExhibit}
            onNavigate={navigate}
            active={activeExhibit}
            onSelect={setActiveExhibit}
          />
        )}

        {page === "reveal" && (
          <Reveal
            onNavigate={navigate}
            onReplay={() => setShowReset(true)}
            onSection={goToSection}
          />
        )}
          </div>
        </div>
      </div>

      {showReset && (
        <div
          className="fixed inset-0 z-[90] grid place-items-center bg-navy-deep/70 px-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-title"
          onClick={() => setShowReset(false)}
        >
          <div
            className="paper-card animate-pop relative w-full max-w-md rounded-sm p-6 sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={() => setShowReset(false)}
              className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-ink-soft/50 transition-colors hover:bg-mist hover:text-navy"
              aria-label="Close dialog"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-turquoise/15 text-seal">
                <ShieldAlert className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-seal">
                  Case management
                </p>
                <h2 id="reset-title" className="font-display text-xl font-semibold text-navy">
                  Re-run the investigation?
                </h2>
              </div>
            </div>
            <p className="mt-4 text-[0.84rem] leading-relaxed text-ink-soft">
              This clears the four exhibits and locks the letter again. The birthday letter and every
              exhibit stay exactly where they are — we would never delete the evidence.
            </p>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button onClick={() => setShowReset(false)} className="btn btn-outline py-2.5 text-[0.78rem]">
                Keep it closed
              </button>
              <button onClick={replay} className="btn btn-primary py-2.5 text-[0.78rem]">
                <RotateCcw className="h-3.5 w-3.5" />
                Clear the case & replay
              </button>
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-dashed border-ink/15 pt-3">
              <PoliceBadge className="h-5 w-auto text-navy/60" />
              <p className="font-mono text-[0.46rem] uppercase tracking-[0.12em] text-ink-soft/45">
                Progress is stored privately in this browser
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
