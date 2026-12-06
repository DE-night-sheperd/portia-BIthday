import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import {
  Check,
  Heart,
  Lock,
  Printer,
  Quote,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  BIRTHDAY_MESSAGE,
  MESSAGE_SIGN_OFF,
  MYSTERY_BOXES,
} from "../lib/data";
import { useConfetti, useLocalStorage } from "../lib/hooks";
import { cn } from "../utils/cn";
import { CasePhoto, Kicker, PoliceBadge, Stamp } from "./ui";

const TOTAL_BOXES = MYSTERY_BOXES.length + 1; // six photos + the final message box

export function MysteryBoxes() {
  const [opened, setOpened] = useLocalStorage<number>("epm-mystery-boxes-v1", 0);
  const finalOpen = opened >= TOTAL_BOXES;
  const messageRef = useRef<HTMLDivElement>(null);
  const burst = useConfetti(70);

  useEffect(() => {
    if (!finalOpen) return;
    const timer = window.setTimeout(() => {
      messageRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 750);
    return () => window.clearTimeout(timer);
  }, [finalOpen]);

  const openNext = () => {
    if (opened < TOTAL_BOXES) setOpened(opened + 1);
  };

  return (
    <section id="mystery-boxes" className="scroll-mt-24 border-y border-ink/10 bg-mist/50">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Kicker>The final exhibit</Kicker>
            <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2.3rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-0.03em] text-navy">
              The mystery <em className="italic">boxes.</em>
            </h2>
            <p className="mt-4 max-w-md text-[0.88rem] leading-relaxed text-ink-soft">
              Seven boxes, Detective. Six photographs of you — and one last box that holds the
              message we have been keeping from you all week. Open them in order.
            </p>
          </div>
          <div className="w-full max-w-xs">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[0.53rem] uppercase tracking-[0.15em] text-ink-soft/60">
                Boxes opened
              </span>
              <span className="font-display text-2xl font-semibold text-navy">
                {opened}
                <span className="text-sm text-ink-soft/50">/{TOTAL_BOXES}</span>
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-turquoise transition-all duration-700"
                style={{ width: `${(opened / TOTAL_BOXES) * 100}%` }}
              />
            </div>
            <p className="mt-2 font-mono text-[0.48rem] uppercase tracking-[0.12em] text-ink-soft/50">
              {finalOpen
                ? "All boxes opened · message delivered"
                : opened === 0
                  ? "Box 01 is waiting"
                  : `Box ${String(opened + 1).padStart(2, "0")} is next`}
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {MYSTERY_BOXES.map((box, index) => {
            const state =
              index < opened ? "opened" : index === opened ? "next" : "locked";
            return (
              <MysteryBox
                key={box.src}
                index={index}
                state={state}
                src={box.src}
                caption={box.caption}
                note={box.note}
                alt={box.alt}
                onOpen={openNext}
              />
            );
          })}

          <MysteryBox
            index={MYSTERY_BOXES.length}
            state={opened >= TOTAL_BOXES ? "opened" : opened === MYSTERY_BOXES.length ? "next" : "locked"}
            final
            onOpen={openNext}
          />
        </div>

        {finalOpen ? (
          <div ref={messageRef} className="animate-pop relative mt-14">
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              aria-hidden="true"
            >
              {burst.map((piece, index) => (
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

            <article className="print-letter paper-card relative mx-auto max-w-3xl overflow-hidden rounded-sm px-6 py-8 sm:px-10 sm:py-11 md:px-14 md:py-14">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-turquoise" />
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <PoliceBadge className="h-8 w-auto text-navy" />
                  <div>
                    <p className="font-mono text-[0.48rem] uppercase tracking-[0.16em] text-ink-soft/55">
                      Case file EPM–001 · final correspondence
                    </p>
                    <p className="font-display text-[0.98rem] font-semibold text-navy">
                      The Mashego family
                    </p>
                  </div>
                </div>
                <Stamp className="rotate-[3deg] px-2.5 py-1 text-[0.52rem] text-seal">
                  Opened with love
                </Stamp>
              </div>

              <div className="relative mt-8 pr-10">
                <Quote
                  className="absolute -right-1 -top-4 h-9 w-9 text-turquoise/30"
                  aria-hidden="true"
                />
                <p className="font-display text-[1.35rem] font-medium italic leading-snug text-navy sm:text-[1.5rem]">
                  Dear Elaine,
                </p>
              </div>

              <div className="mt-5 space-y-4 font-display text-[1.02rem] leading-[1.75] text-ink/85 sm:text-[1.08rem]">
                {BIRTHDAY_MESSAGE.map((paragraph, index) => (
                  <p key={paragraph}>
                    {index === 0 ? (
                      <>
                        <span className="float-left mr-1.5 mt-1 font-display text-[3.1rem] font-semibold leading-[0.8] text-seal">
                          {paragraph.charAt(0)}
                        </span>
                        {paragraph.slice(1)}
                      </>
                    ) : (
                      paragraph
                    )}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-end justify-between gap-5 border-t border-dashed border-ink/20 pt-6">
                <div>
                  <p className="font-display text-[1.35rem] font-semibold italic text-navy">
                    {MESSAGE_SIGN_OFF}
                  </p>
                  <p className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-ink-soft/60">
                    Case closed · cake opened
                  </p>
                </div>
                <div className="wax-seal text-base">EPM</div>
              </div>

              <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full border border-turquoise/20" />
            </article>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button onClick={() => window.print()} className="btn btn-outline py-2.5 text-[0.74rem]">
                <Printer className="h-3.5 w-3.5" />
                Print the message
              </button>
              <button
                onClick={() => setOpened(0)}
                className="inline-flex items-center gap-1.5 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-ink-soft/50 transition-colors hover:text-seal"
              >
                <RotateCcw className="h-3 w-3" />
                Re-wrap the boxes
              </button>
            </div>
          </div>
        ) : (
          <p className="mt-8 flex items-center justify-center gap-2 text-center font-mono text-[0.52rem] uppercase tracking-[0.14em] text-ink-soft/55">
            <Sparkles className="h-3.5 w-3.5 text-teal-ink" />
            The final box stays shut until every photograph has been seen
          </p>
        )}
      </div>
    </section>
  );
}

function MysteryBox({
  index,
  state,
  src,
  caption,
  note,
  alt,
  final = false,
  onOpen,
}: {
  index: number;
  state: "opened" | "next" | "locked";
  src?: string;
  caption?: string;
  note?: string;
  alt?: string;
  final?: boolean;
  onOpen: () => void;
}) {
  const isOpen = state === "opened";
  const isNext = state === "next";
  const isLocked = state === "locked";

  return (
    <button
      onClick={isNext ? onOpen : undefined}
      disabled={!isNext}
      aria-label={
        isOpen
          ? `Box ${index + 1} opened: ${caption ?? "the birthday message"}`
          : isNext
            ? `Open box ${index + 1}`
            : `Box ${index + 1} is locked — open the boxes in order`
      }
      className={cn(
        "mystery-box group relative aspect-[4/5] w-full overflow-hidden rounded-lg text-left",
        isOpen && "is-open",
        isNext && "cursor-pointer",
        isLocked && "cursor-not-allowed",
      )}
    >
      {/* Photo layer */}
      <div className="box-photo absolute inset-0 overflow-hidden rounded-lg bg-navy-deep">
        {final ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-navy-mid to-navy-deep px-4 text-center text-pearl">
            <Heart className="h-10 w-10 fill-rose text-rose" />
            <p className="font-display text-xl font-semibold leading-snug">
              The birthday message
            </p>
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-aqua">
              From your sister, with love
            </p>
          </div>
        ) : (
          <>
            <CasePhoto
              src={src ?? ""}
              alt={alt ?? ""}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/60 to-transparent px-3 pb-3 pt-10">
              <p className="font-display text-[0.95rem] font-semibold italic leading-tight text-pearl">
                {caption}
              </p>
              <p className="mt-0.5 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-aqua/90">
                {note}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Box body */}
      <div
        className={cn(
          "box-body absolute inset-0 rounded-lg",
          final
            ? "bg-gradient-to-br from-aqua via-turquoise to-turquoise-rich"
            : "bg-gradient-to-br from-navy-mid via-navy to-navy-deep",
          isLocked && "opacity-90",
        )}
      >
        <div
          className={cn(
            "absolute inset-y-0 left-[19%] w-4 -translate-x-1/2 sm:w-6",
            final ? "box-ribbon-dark" : "box-ribbon",
          )}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-3 text-center">
          <span
            className={cn(
              "font-display text-4xl font-light tracking-tight",
              final ? "text-navy-deep" : "text-pearl/90",
            )}
          >
            {final ? "★" : String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={cn(
              "font-mono text-[0.48rem] uppercase tracking-[0.2em]",
              final ? "text-navy-deep/85" : "text-pearl/72",
            )}
          >
            {final ? "Final box" : "Mystery box"}
          </span>
          {isNext && (
            <span
              className={cn(
                "mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.46rem] uppercase tracking-[0.12em] transition-transform group-hover:scale-105",
                final
                  ? "bg-navy-deep text-aqua"
                  : "bg-turquoise text-navy-deep",
              )}
            >
              <Sparkles className="h-2.5 w-2.5" />
              Tap to open
            </span>
          )}
          {isLocked && (
            <span
              className={cn(
                "mt-1 inline-flex items-center gap-1 font-mono text-[0.46rem] uppercase tracking-[0.12em]",
                final ? "text-navy-deep/75" : "text-pearl/65",
              )}
            >
              <Lock className="h-2.5 w-2.5" />
              Open in order
            </span>
          )}
          {isOpen && (
            <span className="mt-1 inline-flex items-center gap-1 font-mono text-[0.46rem] uppercase tracking-[0.12em] text-pearl/70">
              <Check className="h-2.5 w-2.5" />
              Opened
            </span>
          )}
        </div>
      </div>

      {/* Lid */}
      <div
        className={cn(
          "box-lid absolute inset-x-0 top-0 z-10 h-[24%] rounded-t-lg shadow-md",
          final ? "bg-turquoise-rich" : "bg-navy-deep",
        )}
      >
        <div
          className={cn(
            "absolute inset-y-0 left-[19%] w-4 -translate-x-1/2 sm:w-6",
            final ? "box-ribbon-dark" : "box-ribbon",
          )}
        />
      </div>

      {isNext && (
        <span className="animate-pulse-ring pointer-events-none absolute inset-0 z-20 rounded-lg border-2 border-turquoise/60" />
      )}
    </button>
  );
}
