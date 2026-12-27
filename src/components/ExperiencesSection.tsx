import { Link } from 'react-router-dom'
import { EXPERIENCES } from '../data/content'

export function ExperiencesSection() {
  return (
    <section
      id="experiences"
      className="relative py-28 md:py-40 px-6 md:px-12 lg:px-16 bg-[#F5F1E9] overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto">
        {/* Centered Header + Signature Circular Button (Kim Gordon Innovations motif) */}
        <div className="text-center max-w-[820px] mx-auto mb-20 md:mb-28">
          <p className="eyebrow text-[#77766C] mb-8 reveal-up">Experiences</p>
          <h2
            className="font-serif-ed font-light text-[#252820] leading-[1.06] tracking-[-0.02em] mb-10 reveal-up"
            style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.7rem)' }}
          >
            Experience India
            <br />
            <em className="italic font-light text-[#263D32]">Beyond the Ordinary.</em>
          </h2>

          <div className="mb-12 reveal-up">
            <a href="#contact" className="circle-cta" aria-label="Inquire about experiences">
              Curated
              <br />
              Offerings
            </a>
          </div>

          <p
            className="font-serif-ed font-light text-[#252820]/90 leading-[1.45] max-w-[680px] mx-auto reveal-up"
            style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.85rem)' }}
          >
            Whether it is your <em className="italic">practice</em>, your{' '}
            <em className="italic">curiosity</em>, or your quiet return{' '}
            <em className="italic">inward</em> — we craft slow, deeply rooted encounters with the
            living soul of India.
          </p>
        </div>

        {/* Alternating Asymmetrical Editorial Rows */}
        <div className="flex flex-col gap-24 md:gap-32">
          {EXPERIENCES.map((exp, idx) => {
            const imageOnLeft = idx % 2 === 1
            return (
              <article
                key={exp.id}
                className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center ${
                  imageOnLeft ? '' : ''
                }`}
              >
                {/* Text Column */}
                <div
                  className={`md:col-span-5 ${
                    imageOnLeft ? 'md:order-2 md:pl-4' : 'md:order-1 md:pr-4'
                  } reveal-up`}
                >
                  <div className="flex items-start gap-4 md:gap-5 mb-5">
                    <span className="font-serif-ed text-[14px] md:text-[15px] text-[#A65E43] pt-2 shrink-0 tracking-[0.06em]">
                      {exp.roman}
                    </span>
                    <h3
                      className="font-display text-[#252820] leading-[1.06] tracking-[0.02em] m-0"
                      style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3.35rem)' }}
                    >
                      {exp.title}
                    </h3>
                  </div>

                  <p className="font-serif-ed italic text-[19px] md:text-[21px] text-[#77766C] mb-4 pl-8 md:pl-10">
                    {exp.subtitle}
                  </p>
                  <p className="font-sans-ed font-light text-[15px] md:text-[16px] leading-[1.7] text-[#252820]/82 max-w-[420px] pl-8 md:pl-10 mb-6">
                    {exp.description}
                  </p>

                  <div className="pl-8 md:pl-10 flex flex-col gap-1.5 border-t border-[#252820]/12 pt-4 max-w-[400px]">
                    <span className="font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#263D32]">
                      {exp.durationNote}
                    </span>
                    <span className="font-sans-ed text-[12px] text-[#77766C]">{exp.locations}</span>
                  </div>

                  <div className="pl-8 md:pl-10 mt-6">
                    <Link
                      to="/destinations"
                      className="ed-link font-sans-ed text-[11px] tracking-[0.24em] uppercase text-[#252820] hover:text-[#A65E43] transition-colors"
                    >
                      Explore journeys
                    </Link>
                  </div>
                </div>

                {/* Image Column */}
                <div
                  className={`md:col-span-7 ${
                    imageOnLeft ? 'md:order-1' : 'md:order-2'
                  } group`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#E9E1D4] ${exp.aspect} w-full shadow-[0_20px_54px_rgba(37,40,32,0.08)] img-reveal-box`}
                    data-cursor="Explore"
                  >
                    <img
                      src={exp.image}
                      alt={exp.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                    />
                    {/* Subtle star accent echoing reference bottom-right motif */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-4 right-5 font-serif-ed text-[20px] text-[#F5F1E9]/85 drop-shadow-sm select-none"
                    >
                      ✦
                    </span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
