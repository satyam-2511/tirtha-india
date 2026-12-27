import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Calendar, Clock, MapPin } from 'lucide-react'
import { DESTINATIONS } from '../data/content'
import { ContactSection } from '../components/ContactSection'

export function DestinationDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const index = DESTINATIONS.findIndex((d) => d.slug === slug)
  const destination = index >= 0 ? DESTINATIONS[index] : DESTINATIONS[0]
  const nextDestination = DESTINATIONS[(index + 1) % DESTINATIONS.length]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [slug])

  return (
    <div className="bg-[#F5F1E9] text-[#252820]">
      {/* Arch-framed Destination Hero */}
      <section className="relative w-full h-[84vh] min-h-[560px] max-h-[880px] overflow-hidden bg-[#F5F1E9]">
        <div className="relative w-full h-full hero-arch overflow-hidden bg-[#21221D]">
          <img
            src={destination.coverImage}
            alt={destination.coverAlt}
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1A211C]/45 via-[#1A211C]/28 to-[#1A211C]/65"
          />

          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pt-16">
            <p className="eyebrow text-[#F5F1E9]/88 mb-4">
              {destination.index} — {destination.region}
            </p>
            <h1
              className="font-display text-[#F5F1E9] leading-[0.98] tracking-[0.03em] mb-4"
              style={{ fontSize: 'clamp(3rem, 8vw, 6.8rem)' }}
            >
              {destination.displayName}
            </h1>
            <p className="font-serif-ed italic font-light text-[22px] md:text-[28px] text-[#F5F1E9]/92">
              {destination.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Narrative & Metadata */}
      <section className="max-w-[1260px] mx-auto px-6 md:px-12 lg:px-16 py-20 md:py-28">
        <div className="mb-12">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#77766C] hover:text-[#263D32] transition-colors no-underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            All Destinations
          </Link>
        </div>

        {/* Metadata bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-7 border-y border-[#252820]/14 mb-16">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#A65E43] mt-1 shrink-0" strokeWidth={1.5} />
            <div>
              <p className="font-sans-ed text-[10px] tracking-[0.22em] uppercase text-[#77766C] mb-1">
                Region
              </p>
              <p className="font-serif-ed text-[19px] text-[#252820]">{destination.region}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#A65E43] mt-1 shrink-0" strokeWidth={1.5} />
            <div>
              <p className="font-sans-ed text-[10px] tracking-[0.22em] uppercase text-[#77766C] mb-1">
                Ideal Pace
              </p>
              <p className="font-serif-ed text-[19px] text-[#252820]">{destination.duration}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Calendar className="w-4 h-4 text-[#A65E43] mt-1 shrink-0" strokeWidth={1.5} />
            <div>
              <p className="font-sans-ed text-[10px] tracking-[0.22em] uppercase text-[#77766C] mb-1">
                Season
              </p>
              <p className="font-serif-ed text-[19px] text-[#252820]">{destination.season}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <blockquote
              className="font-serif-ed italic font-light text-[#263D32] leading-[1.28] mb-10 pl-6 border-l border-[#A65E43]"
              style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)' }}
            >
              “{destination.leadQuote}”
            </blockquote>
            <div className="space-y-6 font-serif-ed font-light text-[21px] md:text-[23px] leading-[1.58] text-[#252820]/90">
              {destination.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 bg-[#E9E1D4]/70 p-8 md:p-10 rounded-[12px]">
            <p className="eyebrow text-[#A65E43] mb-3">Spiritual Focus</p>
            <p className="font-serif-ed italic text-[22px] text-[#252820] mb-8 pb-6 border-b border-[#252820]/14">
              {destination.spiritualFocus}
            </p>
            <p className="eyebrow text-[#77766C] mb-5">Signature Moments</p>
            <ul className="space-y-4 list-none m-0 p-0">
              {destination.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 font-sans-ed font-light text-[14px] md:text-[15px] leading-[1.6] text-[#252820]/88"
                >
                  <span className="font-serif-ed text-[#A65E43] text-[15px] mt-0.5">0{i + 1}</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-9 inline-block px-7 py-3 rounded-full bg-[#252820] text-[#F5F1E9] font-sans-ed text-[11px] tracking-[0.22em] uppercase hover:bg-[#263D32] transition-colors no-underline"
            >
              Begin this journey
            </a>
          </aside>
        </div>

        {/* Photographic Gallery Rhythm */}
        <div className="mt-24 md:mt-32 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {destination.gallery.map((photo, idx) => (
            <figure
              key={idx}
              className={`m-0 ${
                idx === 0 ? 'md:col-span-12' : idx === 1 ? 'md:col-span-5' : 'md:col-span-7'
              }`}
            >
              <div
                className={`overflow-hidden rounded-[14px] bg-[#E9E1D4] ${
                  idx === 0 ? 'aspect-[16/9]' : idx === 1 ? 'aspect-[3/4]' : 'aspect-[3/2]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 font-serif-ed italic text-[17px] text-[#77766C]">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Next Destination Banner */}
        <div className="mt-24 md:mt-32 pt-14 border-t border-[#252820]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="eyebrow text-[#77766C] mb-2">Next Journey</p>
            <h2
              className="font-display text-[#252820] leading-none m-0"
              style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
            >
              {nextDestination.displayName}
            </h2>
          </div>
          <Link
            to={`/destinations/${nextDestination.slug}`}
            className="inline-flex items-center gap-3 circle-cta shrink-0 no-underline"
          >
            <span className="flex flex-col items-center gap-1">
              <span>Explore</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.3} />
            </span>
          </Link>
        </div>
      </section>

      <ContactSection />
    </div>
  )
}
