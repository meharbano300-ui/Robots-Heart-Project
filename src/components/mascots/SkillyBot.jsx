import { useEffect, useState } from "react";
/**
 * Skilly — the friendly automation concierge mascot.
 * Inspired by the user-provided cartoon, re-skinned in luxury gold-on-midnight.
 */
export function SkillyBot({ message = "Hi, I'm Skilly — your automation concierge." }) {
    const [visible, setVisible] = useState(false);
    const [dismissed, setDismissed] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 900);
        return () => clearTimeout(t);
    }, []);
    if (dismissed)
        return null;
    return (<div className={`fixed bottom-6 right-6 z-50 flex flex-col items-end transition-all duration-700 ${visible ? "translate-x-0 opacity-100" : "translate-x-40 opacity-0"}`} style={{ transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
      {/* Speech bubble */}
      <div className="glass relative mb-3 max-w-[260px] rounded-2xl rounded-br-sm px-4 py-3 shadow-lux">
        <button aria-label="Dismiss" onClick={() => setDismissed(true)} className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-foreground/90 text-[11px] text-background shadow-md hover:scale-110 transition">
          ×
        </button>
        <p className="font-display text-sm italic leading-snug text-gold">{message}</p>
      </div>

      {/* Bot */}
      <div className="relative h-[130px] w-[110px]">
        {/* Arm + note */}
        <div className="absolute left-[-46px] top-[44px] origin-right animate-wave">
          <div className="relative flex h-2 w-7 items-center rounded-full" style={{ background: "linear-gradient(90deg, oklch(0.55 0.10 250), var(--gold))" }}>
            <div className="absolute -left-7 top-1/2 flex h-9 w-7 -translate-y-1/2 flex-col gap-1 rounded-sm bg-[oklch(0.96_0.02_90)] px-1 py-1 shadow-md border-t-[3px] border-t-[var(--gold)]">
              <span className="h-[2px] w-full rounded bg-muted-foreground/50"/>
              <span className="h-[2px] w-[70%] rounded bg-muted-foreground/50"/>
              <span className="h-[2px] w-[90%] rounded bg-muted-foreground/50"/>
              <span className="h-[2px] w-[60%] rounded bg-muted-foreground/50"/>
            </div>
          </div>
        </div>

        {/* Head */}
        <div className="absolute left-1/2 top-0 h-[70px] w-[70px] -translate-x-1/2 animate-float rounded-full shadow-gold" style={{ background: "radial-gradient(circle at 30% 30%, oklch(0.92 0.13 90), oklch(0.65 0.16 70) 60%, oklch(0.45 0.10 50))" }}>
          {/* Antenna */}
          <div className="absolute -top-4 left-1/2 h-4 w-[3px] -translate-x-1/2 rounded bg-[var(--gold)]">
            <span className="absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 animate-pulse-glow rounded-full bg-[var(--gold)]"/>
          </div>
          {/* Eyes */}
          <div className="absolute left-[14px] top-[24px] grid h-5 w-5 place-items-center overflow-hidden rounded-full bg-[oklch(0.16_0.02_270)]">
            <span className="block h-[10px] w-[10px] animate-blink rounded-full bg-white relative">
              <span className="absolute left-[2px] top-[2px] h-[3px] w-[3px] rounded-full bg-[var(--gold)]"/>
            </span>
          </div>
          <div className="absolute right-[14px] top-[24px] grid h-5 w-5 place-items-center overflow-hidden rounded-full bg-[oklch(0.16_0.02_270)]">
            <span className="block h-[10px] w-[10px] animate-blink rounded-full bg-white relative">
              <span className="absolute left-[2px] top-[2px] h-[3px] w-[3px] rounded-full bg-[var(--gold)]"/>
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="absolute bottom-0 left-1/2 flex h-[44px] w-[58px] -translate-x-1/2 items-center justify-center rounded-[14px_14px_10px_10px] shadow-lux" style={{ background: "linear-gradient(135deg, oklch(0.30 0.04 270), oklch(0.18 0.02 270))" }}>
          <div className="grid h-7 w-7 place-items-center rounded-full border-2 border-[var(--gold)] bg-[var(--midnight)] font-display text-sm font-bold text-gold">
            S
          </div>
        </div>
      </div>
    </div>);
}
