import { useEffect, useRef, useState } from 'react'

export function CustomCursor() {
  const pillRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)
  const [enabled] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
      : false
  )

  useEffect(() => {
    if (!enabled) return

    let mouseX = -100
    let mouseY = -100
    let curX = -100
    let curY = -100
    let rafId = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]') as HTMLElement | null
      setLabel(target ? target.getAttribute('data-cursor') : null)
    }

    const onLeave = () => setLabel(null)

    const tick = () => {
      curX += (mouseX - curX) * 0.16
      curY += (mouseY - curY) * 0.16
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[60] pointer-events-none transition-opacity duration-300 ${
        label ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex items-center justify-center w-[76px] h-[76px] rounded-full bg-[#F5F1E9] text-[#252820] shadow-[0_12px_32px_rgba(0,0,0,0.22)] font-sans-ed text-[10px] tracking-[0.22em] uppercase">
        {label || 'View'}
      </div>
    </div>
  )
}
