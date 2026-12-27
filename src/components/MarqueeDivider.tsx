interface MarqueeDividerProps {
  word: string
  bgImage: string
  bgAlt: string
  insetImage: string
  insetAlt: string
  insetCaption?: string
  slow?: boolean
}

export function MarqueeDivider({
  word,
  bgImage,
  bgAlt,
  insetImage,
  insetAlt,
  insetCaption,
  slow = false,
}: MarqueeDividerProps) {
  const repeated = Array.from({ length: 6 }, (_, i) => i)

  return (
    <section
      aria-label={`${word} editorial divider`}
      className="relative w-full h-[72vh] md:h-[92vh] overflow-hidden flex items-center bg-[#1D241E]"
    >
      {/* Full-bleed atmospheric texture backdrop */}
      <img
        src={bgImage}
        alt={bgAlt}
        loading="lazy"
        className="parallax-bg absolute inset-0 w-full h-[118%] -top-[9%] object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#171B17]/35 via-[#171B17]/25 to-[#171B17]/40"
      />

      {/* Giant scrolling italic serif marquee (exact Kim Gordon Studio/Projects motif) */}
      <div className="relative z-10 w-full overflow-hidden select-none pointer-events-none">
        <div className={`marquee-track ${slow ? 'marquee-track-slow' : ''}`}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {repeated.map((idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="font-serif-ed italic font-light text-[#F5F1E9] whitespace-nowrap pr-12 md:pr-20 leading-none tracking-[-0.02em]"
                  style={{ fontSize: 'clamp(5.5rem, 19vw, 18rem)' }}
                >
                  {word}{' '}
                  <span className="font-light not-italic opacity-70 px-4 md:px-8">—</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Overlapping right-aligned vertical inset portrait window */}
      <figure className="hidden sm:block absolute right-[4%] md:right-[5.5%] top-1/2 -translate-y-1/2 z-20 w-[210px] md:w-[290px] lg:w-[350px] shadow-[0_28px_64px_rgba(0,0,0,0.32)] overflow-hidden bg-[#252820]">
        <div className="aspect-[2/3] w-full overflow-hidden">
          <img
            src={insetImage}
            alt={insetAlt}
            loading="lazy"
            className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-1000 ease-out"
          />
        </div>
        {insetCaption && (
          <figcaption className="px-4 py-2.5 bg-[#F5F1E9] text-[#252820] font-sans-ed text-[10px] tracking-[0.2em] uppercase">
            {insetCaption}
          </figcaption>
        )}
      </figure>
    </section>
  )
}
