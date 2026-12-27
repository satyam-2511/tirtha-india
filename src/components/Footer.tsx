import { Link } from 'react-router-dom'
import { DESTINATIONS, EXPERIENCES } from '../data/content'
import { CONTACT_CONFIG, getMailtoUrl, getTelUrl, getWhatsAppUrl } from '../config/contact'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-[#21221D] text-[#F5F1E9] pt-20 md:pt-24 pb-24 sm:pb-12 px-6 md:px-12 lg:px-16">
      <div className="max-w-[1340px] mx-auto">
        {/* Top Monumental Display Statement (echoing Kim Gordon footer composition) */}
        <div className="mb-16 md:mb-20">
          <p
            className="font-serif-ed font-normal uppercase tracking-[0.04em] leading-[1.12] text-[#F5F1E9] max-w-[1100px]"
            style={{ fontSize: 'clamp(1.75rem, 4.1vw, 3.35rem)' }}
          >
            Travel the land. Discover its wisdom. Find yourself{' '}
            <em className="italic lowercase font-light text-[#D2BFA4]">within.</em>
          </p>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12 pb-16 border-b border-[#F5F1E9]/14">
          {/* Brand Summary */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2 pr-4">
            <Link
              to="/"
              className="inline-flex items-baseline gap-1.5 text-[#F5F1E9] no-underline mb-4"
            >
              <span className="font-serif-ed text-[30px] font-semibold tracking-[-0.03em]">
                tirtha
              </span>
              <span className="font-serif-ed text-[30px] font-light tracking-[0.02em] text-[#D2BFA4]">
                india
              </span>
            </Link>
            <p className="font-serif-ed font-light text-[18px] leading-[1.55] text-[#F5F1E9]/72 max-w-[300px]">
              Slow journeys into traditional Hatha Yoga, ancient heritage, living craftsmanship, and
              the quiet spiritual heart of India.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#D2BFA4] mb-5">
              Sitemap
            </h3>
            <ul className="space-y-2.5 list-none m-0 p-0">
              {[
                { label: 'Home', to: '/' },
                { label: 'Our Philosophy', to: '/#philosophy' },
                { label: 'Experiences', to: '/#experiences' },
                { label: 'Destinations', to: '/destinations' },
                { label: 'Journal', to: '/#journal' },
                { label: 'Contact', to: '/#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="font-serif-ed font-light text-[16px] tracking-[0.06em] text-[#F5F1E9]/82 hover:text-[#D2BFA4] transition-colors no-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#D2BFA4] mb-5">
              Destinations
            </h3>
            <ul className="space-y-2.5 list-none m-0 p-0">
              {DESTINATIONS.map((dest) => (
                <li key={dest.slug}>
                  <Link
                    to={`/destinations/${dest.slug}`}
                    className="font-serif-ed font-light text-[16px] tracking-[0.05em] text-[#F5F1E9]/82 hover:text-[#D2BFA4] transition-colors no-underline"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h3 className="font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#D2BFA4] mb-5">
              Experiences
            </h3>
            <ul className="space-y-2.5 list-none m-0 p-0">
              {EXPERIENCES.map((exp) => (
                <li key={exp.id}>
                  <a
                    href="/#experiences"
                    className="font-serif-ed font-light text-[15px] tracking-[0.04em] text-[#F5F1E9]/82 hover:text-[#D2BFA4] transition-colors no-underline"
                  >
                    {exp.title
                      .toLowerCase()
                      .replace(/\b\w/g, (c) => c.toUpperCase())
                      .replace('Hatha', 'Hatha')}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow & Contact */}
          <div>
            <h3 className="font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#D2BFA4] mb-5">
              Connect
            </h3>
            <ul className="space-y-2.5 list-none m-0 p-0 mb-6">
              <li>
                <a
                  href={CONTACT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram (${CONTACT_CONFIG.instagramHandle})`}
                  className="font-serif-ed font-light text-[16px] tracking-[0.06em] text-[#F5F1E9]/82 hover:text-[#D2BFA4] transition-colors no-underline"
                >
                  Instagram ({CONTACT_CONFIG.instagramHandle})
                </a>
              </li>
              <li>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-serif-ed font-light text-[16px] tracking-[0.06em] text-[#F5F1E9]/82 hover:text-[#D2BFA4] transition-colors no-underline"
                >
                  Pinterest
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-serif-ed font-light text-[16px] tracking-[0.06em] text-[#F5F1E9]/82 hover:text-[#D2BFA4] transition-colors no-underline"
                >
                  Journal Film
                </a>
              </li>
            </ul>
            <div className="space-y-1.5 font-serif-ed font-light text-[15px] tracking-[0.04em] text-[#F5F1E9]/76">
              <p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D2BFA4] transition-colors no-underline"
                >
                  WhatsApp: {CONTACT_CONFIG.whatsappDisplay}
                </a>
              </p>
              <p>
                <a
                  href={getTelUrl()}
                  className="hover:text-[#D2BFA4] transition-colors no-underline"
                >
                  {CONTACT_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={getMailtoUrl()}
                  className="hover:text-[#D2BFA4] transition-colors no-underline break-all"
                >
                  {CONTACT_CONFIG.email}
                </a>
              </p>
              <p className="pt-1">Rishikesh · New Delhi</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:pr-20 font-sans-ed text-[11px] tracking-[0.2em] uppercase text-[#F5F1E9]/55">
          <p>© TIRTHA INDIA {CURRENT_YEAR} — ALL RIGHTS RESERVED</p>
          <p>Travel · Yoga · Living Heritage</p>
        </div>
      </div>
    </footer>
  )
}
