import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { DESTINATIONS } from '../data/content'
import { NewsletterSection } from '../components/NewsletterSection'

export function DestinationsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  return (
    <div className="bg-[#F5F1E9] text-[#252820] pt-36 md:pt-44">
      <div className="max-w-[1340px] mx-auto px-6 md:px-12 lg:px-16 pb-24 md:pb-32">
        <div className="text-center max-w-[820px] mx-auto mb-20 md:mb-28">
          <p className="eyebrow text-[#77766C] mb-6">Selected Journeys</p>
          <h1
            className="font-serif-ed font-light text-[#252820] leading-[1.03] tracking-[-0.02em] mb-6"
            style={{ fontSize: 'clamp(2.8rem, 6.2vw, 5.4rem)' }}
          >
            Journeys Through <em className="italic font-light text-[#263D32]">India</em>
          </h1>
          <p className="font-serif-ed italic text-[21px] md:text-[24px] text-[#77766C] leading-[1.45]">
            Six distinct landscapes where ancient wisdom, silence, stone architecture, and everyday
            hospitality continue unbroken.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-20 md:gap-y-28">
          {DESTINATIONS.map((dest, idx) => (
            <article
              key={dest.slug}
              className={`group ${idx % 2 === 1 ? 'md:mt-16' : ''}`}
            >
              <Link
                to={`/destinations/${dest.slug}`}
                className="block no-underline text-inherit"
                data-cursor="View"
              >
                <div className="relative aspect-[3/4] rounded-[18px] overflow-hidden bg-[#E9E1D4] mb-6">
                  <img
                    src={dest.coverImage}
                    alt={dest.coverAlt}
                    className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-sans-ed text-[11px] tracking-[0.2em] uppercase text-[#77766C]">
                    <MapPin className="w-3.5 h-3.5 text-[#A65E43]" strokeWidth={1.5} />
                    {dest.region}
                  </span>
                  <span className="font-sans-ed text-[11px] tracking-[0.18em] text-[#77766C]">
                    {dest.duration}
                  </span>
                </div>
                <h2
                  className="font-display text-[#252820] leading-none mb-2 group-hover:text-[#263D32] transition-colors"
                  style={{ fontSize: 'clamp(2.4rem, 4.4vw, 3.9rem)' }}
                >
                  {dest.displayName}
                </h2>
                <p className="font-serif-ed text-[20px] text-[#252820]/80 mb-3">
                  {dest.subtitle}
                </p>
                <span className="ed-link font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#252820]">
                  Discover journey
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>

      <NewsletterSection />
    </div>
  )
}
