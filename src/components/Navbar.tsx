import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { NAV_ITEMS } from '../data/content'

interface NavbarProps {
  onNavigateAnchor?: (hash: string) => void
}

export function Navbar({ onNavigateAnchor }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        ;(document.activeElement as HTMLElement | null)?.blur?.()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleLinkClick = (to: string, e: React.MouseEvent) => {
    setOpen(false)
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
        className={`pointer-events-auto w-full max-w-[720px] rounded-b-[20px] transition-all duration-500 ${
          scrolled || open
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

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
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
