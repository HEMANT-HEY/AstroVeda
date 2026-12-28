export default function AstroVedaLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative flex h-9 w-9 items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          className="h-9 w-9 drop-shadow-[0_0_12px_rgba(245,199,106,0.55)]"
          fill="none"
          aria-hidden="true"
        >
          {/* Outer Navgraha ring */}
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke="url(#logoGold)"
            strokeWidth="1.2"
            strokeDasharray="2.5 3.5"
            opacity="0.8"
          />
          {/* Inner sacred ring */}
          <circle
            cx="24"
            cy="24"
            r="13.5"
            stroke="#48D9E8"
            strokeWidth="0.9"
            opacity="0.55"
          />
          {/* Subtle Navgraha orbital dots */}
          <circle cx="24" cy="4" r="1.8" fill="#F5C76A" />
          <circle cx="44" cy="24" r="1.4" fill="#48D9E8" />
          <circle cx="4" cy="24" r="1.3" fill="#B9B4D5" />
          <circle cx="24" cy="44" r="1.5" fill="#F5C76A" />
          {/* 8-pointed cosmic star */}
          <path
            d="M24 9 L26.9 20.6 L38.5 24 L26.9 27.4 L24 39 L21.1 27.4 L9.5 24 L21.1 20.6 Z"
            fill="url(#logoStar)"
          />
          <path
            d="M24 14 L26 21.8 L34 24 L26 26.2 L24 34 L22 26.2 L14 24 L22 21.8 Z"
            fill="#FFF7DE"
            opacity="0.85"
            transform="rotate(45 24 24)"
          />
          <circle cx="24" cy="24" r="2.6" fill="#090B24" />
          <circle cx="24" cy="24" r="1.4" fill="#F5C76A" />
          <defs>
            <linearGradient id="logoGold" x1="0" y1="0" x2="48" y2="48">
              <stop offset="0%" stopColor="#FFF0C1" />
              <stop offset="50%" stopColor="#F5C76A" />
              <stop offset="100%" stopColor="#7139A8" />
            </linearGradient>
            <linearGradient id="logoStar" x1="10" y1="9" x2="38" y2="39">
              <stop offset="0%" stopColor="#FFF6D6" />
              <stop offset="55%" stopColor="#F5C76A" />
              <stop offset="100%" stopColor="#C98A2B" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-semibold tracking-[0.14em] text-[#F7F3FF] sm:text-xl">
            Astro<span className="text-gold-gradient">Veda</span>
          </span>
          <span className="font-devanagari mt-0.5 text-[10px] tracking-[0.18em] text-[#B9B4D5]/80">
            एस्ट्रोवेद • ज्योतिष
          </span>
        </div>
      )}
    </div>
  );
}
