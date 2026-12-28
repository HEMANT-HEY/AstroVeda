export default function AstroVedaLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#241645] shadow-sm">
        <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="19"
            stroke="#E5C16E"
            strokeWidth="1.2"
            strokeDasharray="2.5 3"
            opacity="0.85"
          />
          <circle cx="24" cy="24" r="12.5" stroke="#B79CED" strokeWidth="0.9" opacity="0.7" />
          <path
            d="M24 9 L26.9 20.6 L38.5 24 L26.9 27.4 L24 39 L21.1 27.4 L9.5 24 L21.1 20.6 Z"
            fill="#E5C16E"
          />
          <circle cx="24" cy="24" r="3" fill="#241645" />
          <circle cx="24" cy="24" r="1.4" fill="#FFF7DE" />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg font-semibold tracking-[0.14em] text-[#241645] sm:text-xl">
            Astro<span className="text-[#9E7326]">Veda</span>
          </span>
          <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8E6A2C]">
            Vedic Astrology & Guidance
          </span>
        </div>
      )}
    </div>
  );
}
