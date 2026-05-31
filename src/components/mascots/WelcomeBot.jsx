import { useEffect, useRef, useState } from "react";
import { Volume2, X } from "lucide-react";
/**
 * WelcomeBot — speaks a friendly greeting on page load / refresh
 * using the browser SpeechSynthesis API. Shows a glass speech bubble
 * over the hero. Auto-dismisses after ~7s.
 */
export function WelcomeBot({ message = "Welcome back. How can I help you today?", }) {
    const [visible, setVisible] = useState(false);
    const spokenRef = useRef(false);
    const speak = () => {
        if (typeof window === "undefined")
            return;
        const synth = window.speechSynthesis;
        if (!synth)
            return;
        try {
            synth.cancel();
            const utter = new SpeechSynthesisUtterance(message);
            utter.rate = 0.98;
            utter.pitch = 1.05;
            utter.volume = 1;
            // pick an English voice if available
            const voices = synth.getVoices();
            const preferred = voices.find((v) => /en-?US/i.test(v.lang) && /female|samantha|google/i.test(v.name)) ||
                voices.find((v) => /^en/i.test(v.lang));
            if (preferred)
                utter.voice = preferred;
            synth.speak(utter);
        }
        catch {
            /* ignore */
        }
    };
    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 600);
        const t2 = setTimeout(() => {
            if (!spokenRef.current) {
                spokenRef.current = true;
                speak();
            }
        }, 1100);
        const t3 = setTimeout(() => setVisible(false), 9000);
        return () => {
            clearTimeout(t);
            clearTimeout(t2);
            clearTimeout(t3);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    if (!visible)
        return null;
    return (<div className="welcome-pop pointer-events-auto absolute left-4 top-4 z-30 flex max-w-[300px] items-start gap-3 md:left-6 md:top-6">
      <div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold/60 bg-[oklch(0.16_0.02_270/0.9)] shadow-gold">
        <span className="absolute -inset-1 animate-pulse-glow rounded-full"/>
        <span className="text-2xl">🤖</span>
        <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 animate-pulse rounded-full bg-[oklch(0.78_0.18_140)] ring-2 ring-[oklch(0.12_0.02_270)]"/>
      </div>
      <div className="glass relative rounded-2xl rounded-tl-sm px-4 py-3 shadow-lux">
        <button aria-label="Dismiss greeting" onClick={() => setVisible(false)} className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-foreground/90 text-background hover:scale-110 transition">
          <X size={12}/>
        </button>
        <p className="font-display text-sm leading-snug text-gold">
          {message}
        </p>
        <button onClick={speak} className="mt-2 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.3em] text-gold/80 transition hover:text-gold">
          <Volume2 size={12}/> Replay
        </button>
      </div>
    </div>);
}
