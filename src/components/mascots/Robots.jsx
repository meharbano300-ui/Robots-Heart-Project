/**
 * A cast of animated, working robots used across every section.
 * Each robot blinks, walks, types, hovers, talks, points or works
 * via pure CSS animations. Every robot accepts an `accent` color so
 * no two robots on the page look the same.
 */
/* A curated palette so each robot reads as its own machine. */
export const BOT = {
    cyan: "oklch(0.82 0.15 200)",
    lime: "oklch(0.86 0.20 130)",
    orange: "oklch(0.78 0.18 55)",
    magenta: "oklch(0.75 0.21 350)",
    blue: "oklch(0.72 0.17 260)",
    gold: "oklch(0.82 0.14 85)",
    red: "oklch(0.68 0.21 25)",
    teal: "oklch(0.80 0.13 180)",
    violet: "oklch(0.74 0.17 300)",
};
const withBot = (accent, style) => ({ ...style, ["--bot"]: accent });
/* ─────────── tiny reusable atoms ─────────── */
const Eye = ({ cx, cy, r = 3 }) => (<g style={{ transformBox: "fill-box", transformOrigin: "center" }} className="animate-blink">
    <circle cx={cx} cy={cy} r={r} fill="var(--bot)"/>
    <circle cx={cx} cy={cy} r={r * 0.45} fill="oklch(0.12 0.02 270)"/>
  </g>);
const Antenna = ({ x, y }) => (<g>
    <line x1={x} y1={y} x2={x} y2={y - 10} stroke="var(--bot)" strokeWidth="1.5"/>
    <circle cx={x} cy={y - 12} r="2.5" fill="var(--bot)" className="animate-pulse-glow"/>
  </g>);
/* ─────────── Walking Robot (loops across container) ─────────── */
export function WalkingRobot({ className = "", reverse = false, style, accent = BOT.cyan }) {
    return (<div className={`pointer-events-none absolute ${reverse ? "animate-walk-rev" : "animate-walk"} ${className}`} style={withBot(accent, style)}>
      <svg viewBox="0 0 60 80" width="56" height="74" xmlns="http://www.w3.org/2000/svg">
        <Antenna x={30} y={6}/>
        <rect x="14" y="8" width="32" height="26" rx="6" fill="oklch(0.24 0.03 270)" stroke="var(--bot)" strokeWidth="1.2"/>
        <rect x="18" y="16" width="24" height="8" rx="3" fill="oklch(0.10 0.02 270)"/>
        <Eye cx={24} cy={20} r={2.5}/>
        <Eye cx={36} cy={20} r={2.5}/>
        <rect x="16" y="36" width="28" height="22" rx="5" fill="oklch(0.20 0.03 270)" stroke="var(--bot)" strokeWidth="1.2"/>
        <circle cx="30" cy="47" r="3" fill="var(--bot)" className="animate-pulse-glow"/>
        <g transform="translate(16 38)" className="animate-arm-a"><rect x="-4" y="0" width="4" height="16" rx="2" fill="var(--bot)" opacity="0.85"/></g>
        <g transform="translate(44 38)" className="animate-arm-b"><rect x="0" y="0" width="4" height="16" rx="2" fill="var(--bot)" opacity="0.85"/></g>
        <g transform="translate(22 58)" className="animate-leg-a"><rect x="-2" y="0" width="4" height="16" rx="2" fill="oklch(0.30 0.03 270)"/></g>
        <g transform="translate(38 58)" className="animate-leg-b"><rect x="-2" y="0" width="4" height="16" rx="2" fill="oklch(0.30 0.03 270)"/></g>
      </svg>
    </div>);
}
/* ─────────── Working Robot (typing on a console) ─────────── */
export function WorkingRobot({ className = "", accent = BOT.lime, style }) {
    return (<svg viewBox="0 0 160 160" className={className} style={withBot(accent, style)} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="wr-g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="oklch(0.30 0.04 270)"/>
          <stop offset="1" stopColor="oklch(0.16 0.02 270)"/>
        </linearGradient>
      </defs>
      <rect x="20" y="118" width="120" height="6" rx="2" fill="var(--bot)" opacity="0.7"/>
      <rect x="40" y="124" width="80" height="22" rx="3" fill="oklch(0.20 0.02 270)" stroke="var(--bot)" strokeWidth="0.8"/>
      <rect x="50" y="60" width="60" height="40" rx="4" fill="oklch(0.10 0.02 270)" stroke="var(--bot)" strokeWidth="1.2"/>
      <rect x="76" y="100" width="8" height="14" fill="oklch(0.20 0.02 270)"/>
      <rect x="68" y="113" width="24" height="3" rx="1" fill="var(--bot)" opacity="0.6"/>
      <g className="animate-scan">
        <rect x="54" y="68" width="52" height="3" fill="var(--bot)" opacity="0.6"/>
      </g>
      <text x="56" y="84" fontSize="6" fontFamily="monospace" fill="var(--bot)">{">"} run task</text>
      <text x="56" y="93" fontSize="6" fontFamily="monospace" fill="var(--bot)" opacity="0.7">ok ✓ deploying…</text>
      <Antenna x={28} y={48}/>
      <rect x="14" y="50" width="28" height="24" rx="6" fill="url(#wr-g)" stroke="var(--bot)" strokeWidth="1.2"/>
      <rect x="18" y="58" width="20" height="7" rx="3" fill="oklch(0.10 0.02 270)"/>
      <Eye cx={23} cy={62} r={2}/>
      <Eye cx={33} cy={62} r={2}/>
      <rect x="10" y="76" width="36" height="32" rx="6" fill="url(#wr-g)" stroke="var(--bot)" strokeWidth="1.2"/>
      <g transform="translate(20 108)" className="animate-type">
        <rect x="-3" y="0" width="6" height="10" rx="2" fill="oklch(0.32 0.03 270)"/>
        <circle cx="0" cy="11" r="3" fill="var(--bot)"/>
      </g>
      <g transform="translate(36 108)" className="animate-type" style={{ animationDelay: "0.22s" }}>
        <rect x="-3" y="0" width="6" height="10" rx="2" fill="oklch(0.32 0.03 270)"/>
        <circle cx="0" cy="11" r="3" fill="var(--bot)"/>
      </g>
    </svg>);
}
/* ─────────── Speaking Robot (talks via a pulsing speech bubble) ─────────── */
export function SpeakingRobot({ className = "", accent = BOT.magenta, style }) {
    return (<svg viewBox="0 0 160 160" className={className} style={withBot(accent, style)} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      {/* speech bubble */}
      <g className="animate-talk-pop">
        <rect x="92" y="20" width="58" height="34" rx="8" fill="oklch(0.18 0.02 270)" stroke="var(--bot)" strokeWidth="1.2"/>
        <path d="M100 54 L96 66 L112 54 Z" fill="oklch(0.18 0.02 270)" stroke="var(--bot)" strokeWidth="1.2"/>
        <circle cx="106" cy="37" r="3" fill="var(--bot)" className="animate-talk-dot"/>
        <circle cx="120" cy="37" r="3" fill="var(--bot)" className="animate-talk-dot" style={{ animationDelay: "0.2s" }}/>
        <circle cx="134" cy="37" r="3" fill="var(--bot)" className="animate-talk-dot" style={{ animationDelay: "0.4s" }}/>
      </g>
      <Antenna x={48} y={36}/>
      {/* head */}
      <rect x="26" y="40" width="60" height="48" rx="14" fill="oklch(0.24 0.03 270)" stroke="var(--bot)" strokeWidth="1.4"/>
      <rect x="34" y="52" width="44" height="18" rx="9" fill="oklch(0.10 0.02 270)"/>
      <Eye cx={46} cy={61} r={3.5}/>
      <Eye cx={66} cy={61} r={3.5}/>
      {/* animated mouth */}
      <g className="animate-mouth">
        <rect x="46" y="76" width="20" height="6" rx="3" fill="var(--bot)"/>
      </g>
      {/* speaker grille body */}
      <rect x="34" y="92" width="44" height="40" rx="8" fill="oklch(0.20 0.03 270)" stroke="var(--bot)" strokeWidth="1.4"/>
      <circle cx="56" cy="112" r="11" fill="none" stroke="var(--bot)" strokeWidth="1.5"/>
      <circle cx="56" cy="112" r="5" fill="var(--bot)" className="animate-pulse-glow"/>
    </svg>);
}
/* ─────────── Instructor Robot (points at a step board) ─────────── */
export function InstructorRobot({ className = "", accent = BOT.orange, style }) {
    return (<svg viewBox="0 0 180 160" className={className} style={withBot(accent, style)} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      {/* board */}
      <rect x="92" y="14" width="76" height="100" rx="6" fill="oklch(0.12 0.02 270)" stroke="var(--bot)" strokeWidth="1.4"/>
      <text x="102" y="34" fontSize="9" fontFamily="monospace" fill="var(--bot)">STEPS</text>
      {[48, 64, 80, 96].map((y, i) => (<g key={y} className="animate-step-in" style={{ animationDelay: `${i * 0.4}s` }}>
          <circle cx="104" cy={y - 3} r="3" fill="var(--bot)"/>
          <rect x="112" y={y - 6} width={44 - i * 6} height="4" rx="2" fill="var(--bot)" opacity="0.55"/>
        </g>))}
      {/* pointer */}
      <g className="animate-point" style={{ transformOrigin: "20px 70px" }}>
        <line x1="40" y1="72" x2="92" y2="62" stroke="var(--bot)" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="92" cy="62" r="3.5" fill="var(--bot)"/>
      </g>
      <Antenna x={42} y={26}/>
      {/* head */}
      <rect x="18" y="30" width="48" height="42" rx="12" fill="oklch(0.24 0.03 270)" stroke="var(--bot)" strokeWidth="1.4"/>
      <rect x="25" y="42" width="34" height="14" rx="7" fill="oklch(0.10 0.02 270)"/>
      <Eye cx={35} cy={49} r={3}/>
      <Eye cx={51} cy={49} r={3}/>
      {/* body */}
      <path d="M14 150 Q14 78 42 78 Q70 78 70 150 Z" fill="oklch(0.20 0.03 270)" stroke="var(--bot)" strokeWidth="1.4"/>
      <circle cx="42" cy="104" r="7" fill="oklch(0.10 0.02 270)" stroke="var(--bot)" strokeWidth="1.4"/>
      <circle cx="42" cy="104" r="3" fill="var(--bot)" className="animate-pulse-glow"/>
    </svg>);
}
/* ─────────── Arm Robot (industrial working arm) ─────────── */
export function ArmRobot({ className = "", accent = BOT.red, style }) {
    return (<svg viewBox="0 0 160 160" className={className} style={withBot(accent, style)} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      {/* base */}
      <rect x="50" y="128" width="60" height="14" rx="4" fill="oklch(0.20 0.03 270)" stroke="var(--bot)" strokeWidth="1.4"/>
      <rect x="70" y="96" width="20" height="36" rx="4" fill="oklch(0.24 0.03 270)" stroke="var(--bot)" strokeWidth="1.4"/>
      <circle cx="80" cy="96" r="8" fill="oklch(0.10 0.02 270)" stroke="var(--bot)" strokeWidth="1.5"/>
      {/* upper arm pivots */}
      <g className="animate-arm-sweep" style={{ transformOrigin: "80px 96px" }}>
        <rect x="76" y="40" width="8" height="58" rx="4" fill="oklch(0.26 0.03 270)" stroke="var(--bot)" strokeWidth="1.4"/>
        <circle cx="80" cy="44" r="6" fill="oklch(0.10 0.02 270)" stroke="var(--bot)" strokeWidth="1.5"/>
        {/* fore arm + claw */}
        <g className="animate-claw-tilt" style={{ transformOrigin: "80px 44px" }}>
          <rect x="80" y="40" width="46" height="8" rx="4" fill="oklch(0.26 0.03 270)" stroke="var(--bot)" strokeWidth="1.4"/>
          <path d="M126 36 L136 30 M126 52 L136 58" stroke="var(--bot)" strokeWidth="3" strokeLinecap="round" className="animate-claw"/>
          <circle cx="124" cy="44" r="4" fill="var(--bot)" className="animate-pulse-glow"/>
        </g>
      </g>
      {/* moving part / spark */}
      <circle cx="40" cy="120" r="6" fill="var(--bot)" className="animate-spark"/>
    </svg>);
}
/* ─────────── Playing Robot (kicks a glowing orb) ─────────── */
export function PlayingRobot({ className = "", accent = BOT.teal, style }) {
    return (<svg viewBox="0 0 160 160" className={className} style={withBot(accent, style)} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <Antenna x={70} y={18}/>
      <rect x="50" y="22" width="40" height="32" rx="8" fill="oklch(0.24 0.03 270)" stroke="var(--bot)" strokeWidth="1.3"/>
      <rect x="56" y="32" width="28" height="10" rx="4" fill="oklch(0.10 0.02 270)"/>
      <Eye cx={64} cy={37} r={2.5}/>
      <Eye cx={78} cy={37} r={2.5}/>
      <path d="M62 49 Q70 54 78 49" stroke="var(--bot)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <rect x="44" y="56" width="52" height="42" rx="8" fill="oklch(0.22 0.03 270)" stroke="var(--bot)" strokeWidth="1.3"/>
      <circle cx="70" cy="76" r="3" fill="var(--bot)" className="animate-pulse-glow"/>
      <g transform="translate(44 60) rotate(-40)"><rect x="-3" y="0" width="6" height="22" rx="3" fill="var(--bot)" opacity="0.85"/></g>
      <g transform="translate(96 60) rotate(40)"><rect x="-3" y="0" width="6" height="22" rx="3" fill="var(--bot)" opacity="0.85"/></g>
      <g transform="translate(56 98)" className="animate-leg-a"><rect x="-3" y="0" width="6" height="22" rx="3" fill="oklch(0.30 0.03 270)"/></g>
      <g transform="translate(84 98)" className="animate-leg-b"><rect x="-3" y="0" width="6" height="22" rx="3" fill="oklch(0.30 0.03 270)"/></g>
      <g style={{ transformBox: "fill-box", transformOrigin: "center" }} className="animate-kick">
        <circle cx="115" cy="128" r="9" fill="var(--bot)"/>
        <circle cx="115" cy="128" r="9" fill="none" stroke="oklch(0.10 0.02 270)" strokeWidth="1.5" strokeDasharray="3 3"/>
      </g>
    </svg>);
}
/* ─────────── Drone / Flying Robot ─────────── */
export function DroneBot({ className = "", accent = BOT.violet, style }) {
    return (<div className={`pointer-events-none animate-hover-bob ${className}`} style={withBot(accent, style)}>
      <svg viewBox="0 0 120 90" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <g style={{ transformBox: "fill-box", transformOrigin: "center" }} className="animate-spin-slow">
          <ellipse cx="20" cy="20" rx="18" ry="3" fill="var(--bot)" opacity="0.5"/>
        </g>
        <g style={{ transformBox: "fill-box", transformOrigin: "center" }} className="animate-spin-slow">
          <ellipse cx="100" cy="20" rx="18" ry="3" fill="var(--bot)" opacity="0.5"/>
        </g>
        <line x1="20" y1="22" x2="40" y2="40" stroke="oklch(0.30 0.03 270)" strokeWidth="2"/>
        <line x1="100" y1="22" x2="80" y2="40" stroke="oklch(0.30 0.03 270)" strokeWidth="2"/>
        <ellipse cx="60" cy="50" rx="28" ry="20" fill="oklch(0.22 0.03 270)" stroke="var(--bot)" strokeWidth="1.3"/>
        <rect x="46" y="44" width="28" height="10" rx="5" fill="oklch(0.10 0.02 270)"/>
        <Eye cx={54} cy={49} r={2.4}/>
        <Eye cx={66} cy={49} r={2.4}/>
        <circle cx="60" cy="68" r="3" fill="var(--bot)" className="animate-pulse-glow"/>
      </svg>
    </div>);
}
/* ─────────── Tiny Bot (decorative scatter) ─────────── */
export function TinyBot({ className = "", style, accent = BOT.gold }) {
    return (<div className={`pointer-events-none animate-float ${className}`} style={withBot(accent, style)}>
      <svg viewBox="0 0 40 50" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <Antenna x={20} y={6}/>
        <rect x="6" y="8" width="28" height="22" rx="5" fill="oklch(0.24 0.03 270)" stroke="var(--bot)" strokeWidth="1"/>
        <rect x="10" y="14" width="20" height="6" rx="2" fill="oklch(0.10 0.02 270)"/>
        <Eye cx={15} cy={17} r={1.6}/>
        <Eye cx={25} cy={17} r={1.6}/>
        <rect x="10" y="32" width="20" height="14" rx="3" fill="oklch(0.20 0.03 270)" stroke="var(--bot)" strokeWidth="1"/>
        <circle cx="20" cy="39" r="2" fill="var(--bot)"/>
      </svg>
    </div>);
}
/* ─────────── Roller Bot (rolls on a wheel) ─────────── */
export function RollerBot({ className = "", accent = BOT.blue, style }) {
    return (<svg viewBox="0 0 120 130" className={className} style={withBot(accent, style)} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <Antenna x={60} y={14}/>
      <rect x="34" y="18" width="52" height="44" rx="14" fill="oklch(0.24 0.03 270)" stroke="var(--bot)" strokeWidth="1.4"/>
      <rect x="42" y="32" width="36" height="16" rx="8" fill="oklch(0.10 0.02 270)"/>
      <Eye cx={53} cy={40} r={3.5}/>
      <Eye cx={67} cy={40} r={3.5}/>
      <rect x="46" y="66" width="28" height="26" rx="8" fill="oklch(0.20 0.03 270)" stroke="var(--bot)" strokeWidth="1.4"/>
      <circle cx="60" cy="79" r="4" fill="var(--bot)" className="animate-pulse-glow"/>
      {/* wheel */}
      <g style={{ transformBox: "fill-box", transformOrigin: "center" }} className="animate-spin-slow">
        <circle cx="60" cy="106" r="16" fill="oklch(0.16 0.02 270)" stroke="var(--bot)" strokeWidth="2"/>
        <line x1="60" y1="92" x2="60" y2="120" stroke="var(--bot)" strokeWidth="1.5"/>
        <line x1="46" y1="106" x2="74" y2="106" stroke="var(--bot)" strokeWidth="1.5"/>
      </g>
    </svg>);
}
/* ─────────── Big Boss Robot (large hero feature) ─────────── */
export function BigBossBot({ className = "", accent = BOT.gold, style }) {
    return (<svg viewBox="0 0 240 300" className={className} style={withBot(accent, style)} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="bb-body" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="oklch(0.32 0.05 270)"/>
          <stop offset="1" stopColor="oklch(0.13 0.02 270)"/>
        </linearGradient>
      </defs>
      {/* rotating orbit ring */}
      <g style={{ transformBox: "fill-box", transformOrigin: "center" }} className="animate-spin-slow">
        <circle cx="120" cy="92" r="86" fill="none" stroke="var(--bot)" strokeWidth="1" strokeDasharray="3 10" opacity="0.7"/>
      </g>
      <g style={{ transformBox: "fill-box", transformOrigin: "center" }} className="animate-spin-rev">
        <circle cx="120" cy="92" r="100" fill="none" stroke="var(--bot)" strokeWidth="0.8" strokeDasharray="1 14" opacity="0.4"/>
      </g>
      <Antenna x={120} y={20}/>
      {/* head */}
      <rect x="68" y="24" width="104" height="84" rx="24" fill="url(#bb-body)" stroke="var(--bot)" strokeWidth="1.8"/>
      <rect x="82" y="50" width="76" height="24" rx="11" fill="oklch(0.07 0.02 270)"/>
      <Eye cx={102} cy={62} r={5.5}/>
      <Eye cx={138} cy={62} r={5.5}/>
      <path d="M96 88 Q120 100 144 88" stroke="var(--bot)" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* ears */}
      <rect x="60" y="56" width="10" height="22" rx="4" fill="oklch(0.18 0.02 270)" stroke="var(--bot)" strokeWidth="1.2"/>
      <rect x="170" y="56" width="10" height="22" rx="4" fill="oklch(0.18 0.02 270)" stroke="var(--bot)" strokeWidth="1.2"/>
      {/* neck */}
      <rect x="108" y="108" width="24" height="14" fill="url(#bb-body)"/>
      {/* body */}
      <path d="M50 270 Q50 138 120 138 Q190 138 190 270 Z" fill="url(#bb-body)" stroke="var(--bot)" strokeWidth="1.8"/>
      <circle cx="120" cy="182" r="16" fill="oklch(0.09 0.02 270)" stroke="var(--bot)" strokeWidth="1.6"/>
      <circle cx="120" cy="182" r="7" fill="var(--bot)" className="animate-pulse-glow"/>
      {/* chest readouts */}
      <rect x="86" y="214" width="68" height="6" rx="3" fill="var(--bot)" opacity="0.35"/>
      <rect x="86" y="226" width="48" height="6" rx="3" fill="var(--bot)" opacity="0.25"/>
      {/* waving arm */}
      <g transform="translate(50 150)" className="animate-wave" style={{ transformOrigin: "top center" }}>
        <rect x="-8" y="0" width="14" height="62" rx="6" fill="url(#bb-body)" stroke="var(--bot)" strokeWidth="1.2"/>
        <circle cx="-1" cy="66" r="9" fill="var(--bot)"/>
      </g>
      <g transform="translate(190 150)" className="animate-arm-b">
        <rect x="-6" y="0" width="14" height="62" rx="6" fill="url(#bb-body)" stroke="var(--bot)" strokeWidth="1.2"/>
        <circle cx="1" cy="66" r="9" fill="var(--bot)"/>
      </g>
    </svg>);
}
/* ─────────── Robotic background (circuit grid + scattered tiny bots) ─────────── */
export function RoboticBg({ density = 6, className = "" }) {
    const palette = Object.values(BOT);
    const bots = Array.from({ length: density }).map((_, i) => {
        const left = (i * 137) % 92;
        const top = (i * 53) % 88;
        const size = 26 + ((i * 7) % 22);
        const delay = (i % 5) * 0.6;
        return { left, top, size, delay, i, accent: palette[i % palette.length] };
    });
    return (<div className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`} aria-hidden>
      <div className="absolute inset-0 robotic-grid opacity-50"/>
      <div className="absolute inset-0 circuit-lines opacity-40"/>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 35%, var(--background) 88%)" }}/>
      {bots.map((b) => (<TinyBot key={b.i} accent={b.accent} style={{
                position: "absolute",
                left: `${b.left}%`,
                top: `${b.top}%`,
                width: b.size,
                height: b.size * 1.25,
                opacity: 0.16,
                animationDelay: `${b.delay}s`,
            }}/>))}
    </div>);
}
