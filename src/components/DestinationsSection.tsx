import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { DESTINATIONS } from '../data/content'

export function DestinationsSection() {
  return (
    <section
      id="destinations"
      className="relative py-28 md:py-40 px-6 md:px-12 lg:px-16 bg-[#F5F1E9]"
    >
      <div className="max-w-[1340px] mx-auto">
        {/* Centered Header matching Selected Works rhythm */}
        <div className="text-center max-w-[820px] mx-auto mb-20 md:mb-28">
          <p className="eyebrow text-[#77766C] mb-8 reveal-up">Selected Journeys</p>
          <h2
            className="font-serif-ed font-light text-[#252820] leading-[1.05] tracking-[-0.02em] mb-4 reveal-up"
            style={{ fontSize: 'clamp(2.6rem, 5.8vw, 5rem)' }}
          >
            Journeys Through
            <br />
            <em className="italic font-light text-[#263D32]">India</em>
          </h2>
          <p className="font-serif-ed italic text-[20px] md:text-[24px] text-[#77766C] mb-11 reveal-up">
            Where Every Destination Holds a Story
          </p>
          <div className="reveal-up">
            <Link to="/destinations" className="circle-cta">
              View All
            </Link>
          </div>
        </div>

        {/* Varied Asymmetrical Editorial Grid (NOT 6 identical boxes) */}
        <div className="space-y-20 md:space-y-28">
          {/* Row 1: Himalayas (tall 7-col offset feel) + Rajasthan (5-col pushed down) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-start">
            <DestinationCard destination={DESTINATIONS[0]} className="md:col-span-6" aspect="aspect-[3/4]" />
            <DestinationCard
              destination={DESTINATIONS[1]}
              className="md:col-span-6 md:mt-20"
              aspect="aspect-[4/5]"
            />
          </div>

          {/* Row 2: Hampi (5-col) + Odisha (7-col wider poetic ratio) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-start">
            <DestinationCard
              destination={DESTINATIONS[2]}
              className="md:col-span-5 md:mt-12"
              aspect="aspect-[3/4]"
            />
            <DestinationCard
              destination={DESTINATIONS[3]}
              className="md:col-span-7"
              aspect="aspect-[5/4]"
            />
          </div>

          {/* Row 3: Uttar Pradesh (7-col balanced feature) + Bihar (5-col elevated) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-start">
            <DestinationCard
              destination={DESTINATIONS[4]}
              className="md:col-span-7"
              aspect="aspect-[4/4]"
            />
            <DestinationCard
              destination={DESTINATIONS[5]}
              className="md:col-span-5 md:mt-24"
              aspect="aspect-[3/4]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

interface DestinationCardProps {
  destination: (typeof DESTINATIONS)[number]
  className?: string
  aspect: string
}

function DestinationCard({ destination, className = '', aspect }: DestinationCardProps) {
  return (
    <article className={`group ${className}`}>
      <Link
        to={`/destinations/${destination.slug}`}
        className="block no-underline text-inherit focus-visible:outline-none"
        data-cursor="View"
      >
        <div
          className={`relative w-full ${aspect} rounded-[18px] overflow-hidden bg-[#E9E1D4] mb-6 md:mb-7 img-reveal-box`}
        >
          <img
            src={destination.coverImage}
            alt={destination.coverAlt}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#252820]/0 group-hover:bg-[#252820]/10 transition-colors duration-500"
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 font-sans-ed text-[11px] tracking-[0.2em] uppercase text-[#77766C]">
              <MapPin className="w-3.5 h-3.5 text-[#A65E43]" strokeWidth={1.5} />
              {destination.region}
            </span>
            <span className="font-sans-ed text-[11px] tracking-[0.18em] text-[#77766C]">
              {destination.index}
            </span>
          </div>

          <h3
            className="font-display text-[#252820] leading-[0.98] tracking-[0.02em] m-0 group-hover:text-[#263D32] transition-colors duration-400"
            style={{ fontSize: 'clamp(2.35rem, 4.4vw, 4.1rem)' }}
          >
            {destination.displayName}
          </h3>

          <div className="flex flex-wrap items-baseline justify-between gap-4 pt-1">
            <p className="font-serif-ed text-[18px] md:text-[20px] text-[#252820]/80 m-0">
              {destination.subtitle}
            </p>
            <span className="ed-link font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#252820] group-hover:text-[#A65E43] transition-colors">
              Explore
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}
