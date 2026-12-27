import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Mail, Phone } from 'lucide-react'
import { NAV_ITEMS } from '../data/content'
import { CONTACT_CONFIG, getMailtoUrl, getTelUrl, getWhatsAppUrl } from '../config/contact'
import { WhatsAppIcon } from './WhatsAppIcon'

interface NavbarProps {
  onNavigateAnchor?: (hash: string) => void
}

export function Navbar({ onNavigateAnchor }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const [connectOpen, setConnectOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const [prevPathname, setPrevPathname] = useState(location.pathname)

  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname)
    setOpen(false)
    setConnectOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setConnectOpen(false)
        ;(document.activeElement as HTMLElement | null)?.blur?.()
      }
    }
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setConnectOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  const handleLinkClick = (to: string, e: React.MouseEvent) => {
    setOpen(false)
    setConnectOpen(false)
    if (to.startsWith('/#')) {
      e.preventDefault()
      const hash = to.slice(1)
      if (location.pathname !== '/') {
        navigate('/')
        window.setTimeout(() => {
          const el = document.querySelector(hash)
          el?.scrollIntoView({ behavior: 'smooth' })
        }, 120)
      } else if (onNavigateAnchor) {
        onNavigateAnchor(hash)
      } else {
        const el = document.querySelector(hash)
        el?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 md:px-6 pointer-events-none">
      <div
        ref={headerRef}
        className={`relative pointer-events-auto w-full max-w-[740px] rounded-b-[20px] transition-all duration-500 ${
          scrolled || open || connectOpen
            ? 'bg-[#FDFBF7]/95 backdrop-blur-md shadow-[0_14px_40px_rgba(33,34,29,0.10)] border-x border-b border-[#252820]/8'
            : 'bg-[#FFFFFF] shadow-[0_10px_32px_rgba(33,34,29,0.08)]'
        }`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 md:px-9 h-[58px] md:h-[62px]">
          <Link
            to="/"
            onClick={() => {
              setOpen(false)
              setConnectOpen(false)
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
            className="flex items-baseline gap-1.5 text-[#252820] no-underline group"
            aria-label="Tirtha India Home"
          >
            <span className="font-serif-ed text-[25px] md:text-[28px] font-semibold tracking-[-0.03em] leading-none">
              tirtha
            </span>
            <span className="font-serif-ed text-[25px] md:text-[28px] font-light tracking-[0.02em] leading-none text-[#77766C] group-hover:text-[#A65E43] transition-colors duration-300">
              india
            </span>
          </Link>

          <div className="flex items-center gap-4 md:gap-6">
            {/* Desktop "Let's Connect" CTA + editorial dropdown */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => {
                  setConnectOpen((v) => !v)
                  setOpen(false)
                }}
                aria-expanded={connectOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#252820]/18 text-[#252820] font-sans-ed text-[11px] tracking-[0.16em] uppercase hover:border-[#263D32] hover:bg-[#263D32] hover:text-[#F5F1E9] transition-all duration-300 cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-[#263D32]/50"
              >
                <span>Let’s Connect</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    connectOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>

              {connectOpen && (
                <div
                  role="menu"
                  aria-label="Direct contact options"
                  className="absolute right-0 top-[calc(100%+18px)] w-[270px] rounded-[14px] bg-[#FDFBF7] border border-[#252820]/10 shadow-[0_20px_50px_rgba(33,34,29,0.14)] p-2 z-50"
                >
                  <a
                    role="menuitem"
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setConnectOpen(false)}
                    className="flex items-center gap-3.5 px-4 py-3 rounded-[10px] text-[#252820] hover:bg-[#F5F1E9] transition-colors no-underline group"
                  >
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#25D366]/14 text-[#169C46] shrink-0">
                      <WhatsAppIcon className="w-4 h-4" />
                    </span>
                    <span className="flex flex-col">
                      <span className="font-serif-ed text-[18px] leading-tight group-hover:text-[#263D32]">
                        WhatsApp Us
                      </span>
                      <span className="font-sans-ed text-[11px] text-[#77766C] tracking-[0.02em]">
                        {CONTACT_CONFIG.whatsappDisplay}
                      </span>
                    </span>
                  </a>

                  <a
                    role="menuitem"
                    href={getTelUrl()}
                    onClick={() => setConnectOpen(false)}
                    className="flex items-center gap-3.5 px-4 py-3 rounded-[10px] text-[#252820] hover:bg-[#F5F1E9] transition-colors no-underline group"
                  >
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#263D32]/10 text-[#263D32] shrink-0">
                      <Phone className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </span>
                    <span className="flex flex-col">
                      <span className="font-serif-ed text-[18px] leading-tight group-hover:text-[#263D32]">
                        Call Us
                      </span>
                      <span className="font-sans-ed text-[11px] text-[#77766C] tracking-[0.02em]">
                        {CONTACT_CONFIG.phoneDisplay}
                      </span>
                    </span>
                  </a>

                  <a
                    role="menuitem"
                    href={getMailtoUrl()}
                    onClick={() => setConnectOpen(false)}
                    className="flex items-center gap-3.5 px-4 py-3 rounded-[10px] text-[#252820] hover:bg-[#F5F1E9] transition-colors no-underline group"
                  >
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#A65E43]/12 text-[#A65E43] shrink-0">
                      <Mail className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </span>
                    <span className="flex flex-col min-w-0">
                      <span className="font-serif-ed text-[18px] leading-tight group-hover:text-[#263D32]">
                        Email Us
                      </span>
                      <span className="font-sans-ed text-[11px] text-[#77766C] truncate">
                        {CONTACT_CONFIG.email}
                      </span>
                    </span>
                  </a>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setOpen((v) => !v)
                setConnectOpen(false)
              }}
              aria-expanded={open}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              className="relative flex flex-col justify-center items-end gap-[5px] w-10 h-10 -mr-2 rounded-full cursor-pointer text-[#252820] hover:text-[#263D32] transition-colors outline-none focus-visible:ring-1 focus-visible:ring-[#263D32]/45"
            >
              <span
                className={`block h-[1.5px] bg-current transition-all duration-400 origin-center ${
                  open ? 'w-5 translate-y-[6.5px] rotate-45' : 'w-5'
                }`}
              />
              <span
                className={`block h-[1.5px] bg-current transition-all duration-300 ${
                  open ? 'w-0 opacity-0' : 'w-3.5'
                }`}
              />
              <span
                className={`block h-[1.5px] bg-current transition-all duration-400 origin-center ${
                  open ? 'w-5 -translate-y-[6.5px] -rotate-45' : 'w-5'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Expandable Numbered Editorial Menu (Kim Gordon signature pattern) */}
        <div className="nav-drawer-panel" data-open={open ? 'true' : 'false'}>
          <div className="nav-drawer-inner">
            <nav
              aria-label="Primary navigation"
              className="px-6 md:px-9 pb-7 pt-2 border-t border-[#252820]/10"
            >
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 list-none m-0 p-0">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.to === '/'
                      ? location.pathname === '/'
                      : item.to === '/destinations' && location.pathname.startsWith('/destinations')
                  return (
                    <li key={item.num}>
                      <Link
                        to={item.to}
                        onClick={(e) => handleLinkClick(item.to, e)}
                        className={`group flex items-baseline gap-3.5 py-2.5 border-b border-[#252820]/8 transition-colors duration-300 ${
                          isActive ? 'text-[#263D32]' : 'text-[#252820] hover:text-[#A65E43]'
                        }`}
                      >
                        <span className="font-sans-ed text-[11px] tracking-[0.14em] text-[#77766C] group-hover:text-[#A65E43] transition-colors">
                          {item.num}
                        </span>
                        <span className="font-serif-ed text-[24px] md:text-[26px] font-light tracking-[-0.01em] group-hover:translate-x-1.5 transition-transform duration-300">
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>

              {/* Mobile direct contact row (clean, uncluttered) */}
              <div className="sm:hidden mt-5 pt-4 border-t border-[#252820]/10">
                <p className="font-sans-ed text-[10px] tracking-[0.26em] uppercase text-[#77766C] mb-3">
                  Let’s Connect
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-[10px] bg-[#25D366]/10 text-[#1A7D3D] font-sans-ed text-[10px] tracking-[0.12em] uppercase no-underline"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={getTelUrl()}
                    onClick={() => setOpen(false)}
                    className="flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-[10px] bg-[#263D32]/8 text-[#263D32] font-sans-ed text-[10px] tracking-[0.12em] uppercase no-underline"
                  >
                    <Phone className="w-4 h-4" strokeWidth={1.6} />
                    <span>Call Us</span>
                  </a>
                  <a
                    href={getMailtoUrl()}
                    onClick={() => setOpen(false)}
                    className="flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-[10px] bg-[#A65E43]/10 text-[#A65E43] font-sans-ed text-[10px] tracking-[0.12em] uppercase no-underline"
                  >
                    <Mail className="w-4 h-4" strokeWidth={1.6} />
                    <span>Email Us</span>
                  </a>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[11px] tracking-[0.22em] uppercase text-[#77766C]">
                <span>Discover the Soul of India</span>
                <span className="hidden sm:inline">Himalayas · Rajasthan · Hampi · Odisha · UP · Bihar</span>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
