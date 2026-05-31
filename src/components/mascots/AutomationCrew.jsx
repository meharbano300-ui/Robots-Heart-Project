/**
 * Character mascots used in the crew section.
 * Each accepts an `accent` color so every robot reads as its own machine.
 */
const withBot = (accent) => ({ ["--bot"]: accent });
export function ConciergeBot({ className = "", accent = "oklch(0.82 0.15 200)" }) {
    return (<svg viewBox="0 0 200 220" className={className} style={withBot(accent)} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="cb-body" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="oklch(0.30 0.04 270)"/>
          <stop offset="1" stopColor="oklch(0.15 0.02 270)"/>
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="200" rx="70" ry="8" fill="oklch(0 0 0 / 0.4)"/>
      <rect x="50" y="90" width="100" height="100" rx="26" fill="url(#cb-body)" stroke="var(--bot)" strokeWidth="1.6"/>
      <path d="M85 110 L100 120 L115 110 L115 130 L100 122 L85 130 Z" fill="var(--bot)"/>
      <circle cx="100" cy="60" r="42" fill="url(#cb-body)" stroke="var(--bot)" strokeWidth="1.6"/>
      <rect x="70" y="10" width="60" height="14" rx="2" fill="oklch(0.10 0.02 270)"/>
      <rect x="78" y="-2" width="44" height="22" rx="2" fill="oklch(0.10 0.02 270)"/>
      <rect x="78" y="14" width="44" height="3" fill="var(--bot)"/>
      <g className="animate-blink" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
        <circle cx="85" cy="60" r="6" fill="var(--bot)"/>
        <circle cx="115" cy="60" r="6" fill="var(--bot)"/>
      </g>
      <circle cx="86" cy="61" r="2.4" fill="oklch(0.12 0.02 270)"/>
      <circle cx="116" cy="61" r="2.4" fill="oklch(0.12 0.02 270)"/>
      <path d="M86 78 Q100 88 114 78" stroke="var(--bot)" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <rect x="30" y="150" width="140" height="6" rx="3" fill="var(--bot)"/>
      <circle cx="60" cy="148" r="6" fill="var(--bot)" opacity="0.7"/>
      <circle cx="140" cy="148" r="6" fill="var(--bot)" opacity="0.7"/>
    </svg>);
}
export function GearSage({ className = "", accent = "oklch(0.86 0.20 130)" }) {
    return (<svg viewBox="0 0 200 220" className={className} style={withBot(accent)} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="gs-body" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="oklch(0.30 0.04 280)"/>
          <stop offset="1" stopColor="oklch(0.16 0.02 270)"/>
        </linearGradient>
      </defs>
      <g transform="translate(100 60)">
        <g style={{ transformOrigin: "center", animation: "spin-slow 20s linear infinite" }}>
          <circle r="46" fill="none" stroke="var(--bot)" strokeWidth="1.5" strokeDasharray="4 6"/>
        </g>
      </g>
      <rect x="55" y="25" width="90" height="80" rx="22" fill="url(#gs-body)" stroke="var(--bot)" strokeWidth="1.6"/>
      <rect x="65" y="50" width="70" height="22" rx="11" fill="oklch(0.10 0.02 270)"/>
      <circle cx="84" cy="61" r="3" fill="var(--bot)">
        <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="116" cy="61" r="3" fill="var(--bot)">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
      </circle>
      <rect x="90" y="105" width="20" height="10" fill="url(#gs-body)"/>
      <path d="M40 200 Q40 130 100 130 Q160 130 160 200 Z" fill="url(#gs-body)" stroke="var(--bot)" strokeWidth="1.6"/>
      <circle cx="100" cy="158" r="12" fill="oklch(0.09 0.02 270)" stroke="var(--bot)" strokeWidth="1.5"/>
      <circle cx="100" cy="158" r="5" fill="var(--bot)" className="animate-pulse-glow"/>
    </svg>);
}
export function QuillScribe({ className = "", accent = "oklch(0.75 0.21 350)" }) {
    return (<svg viewBox="0 0 200 220" className={className} style={withBot(accent)} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="qs-body" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="oklch(0.30 0.04 220)"/>
          <stop offset="1" stopColor="oklch(0.16 0.02 240)"/>
        </linearGradient>
      </defs>
      <rect x="30" y="120" width="80" height="80" rx="4" fill="oklch(0.94 0.03 80)" transform="rotate(-6 70 160)"/>
      <line x1="40" y1="140" x2="100" y2="140" stroke="var(--bot)" strokeWidth="1.4" transform="rotate(-6 70 160)"/>
      <line x1="40" y1="155" x2="100" y2="155" stroke="var(--bot)" strokeWidth="1.4" transform="rotate(-6 70 160)"/>
      <line x1="40" y1="170" x2="90" y2="170" stroke="var(--bot)" strokeWidth="1.4" transform="rotate(-6 70 160)"/>
      <ellipse cx="120" cy="70" rx="46" ry="42" fill="url(#qs-body)" stroke="var(--bot)" strokeWidth="1.6"/>
      <circle cx="135" cy="72" r="12" fill="none" stroke="var(--bot)" strokeWidth="2"/>
      <line x1="147" y1="80" x2="155" y2="100" stroke="var(--bot)" strokeWidth="1.5"/>
      <circle cx="135" cy="72" r="3" fill="var(--bot)"/>
      <circle cx="105" cy="68" r="4" fill="var(--bot)"/>
      <path d="M100 90 Q115 100 130 90 Q145 100 155 88" stroke="var(--bot)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M70 200 Q70 130 120 130 Q170 130 170 200 Z" fill="url(#qs-body)" stroke="var(--bot)" strokeWidth="1.6"/>
      <path d="M150 110 L185 60 L180 95 Z" fill="var(--bot)"/>
      <line x1="150" y1="110" x2="160" y2="140" stroke="var(--bot)" strokeWidth="2"/>
    </svg>);
}
