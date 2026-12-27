import { useState, type FormEvent } from 'react'
import { EDITORIAL_PHOTOS } from '../data/content'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error')
      setMessage('Please enter a valid email address to receive our dispatches.')
      return
    }
    setStatus('success')
    setMessage('Thank you. Your first letter from the ancient paths of India will arrive soon.')
    setEmail('')
  }

  return (
    <section
      id="newsletter"
      className="relative bg-[#263D32] text-[#F5F1E9] py-20 md:py-28 px-6 md:px-12 lg:px-16 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto">
        <p className="eyebrow text-[#F5F1E9]/72 text-center mb-14 md:mb-16 reveal-up">
          Newsletter
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left editorial copy + crisp white input + signature circular button */}
          <div className="lg:col-span-7 reveal-up">
            <h2
              className="font-serif-ed font-medium text-[#F5F1E9] leading-[1.06] tracking-[-0.02em] mb-6"
              style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.1rem)' }}
            >
              Stay Connected <em className="italic font-light">to the Journey.</em>
            </h2>
            <p className="font-sans-ed font-light text-[15px] md:text-[16px] leading-[1.75] text-[#F5F1E9]/82 max-w-[540px] mb-10">
              Receive stories, reflections and inspiration from the ancient paths of India. Quiet
              seasonal letters covering yoga sadhana, heritage conservation, sacred architecture,
              and small-group departures.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <label
                htmlFor="newsletter-email"
                className="block font-sans-ed text-[13px] tracking-[0.04em] text-[#F5F1E9]/85 mb-4"
              >
                Enter your email:
              </label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (status !== 'idle') setStatus('idle')
                  }}
                  placeholder="ex: namaste@tirthaindia.com"
                  className="w-full sm:w-[340px] h-[52px] px-4 bg-[#F5F1E9] text-[#252820] placeholder:text-[#77766C] font-sans-ed text-[14px] rounded-none border-0 outline-none focus:ring-2 focus:ring-[#D2BFA4]"
                  autoComplete="email"
                />
                <button
                  type="submit"
                  className="circle-cta circle-cta-light !w-[100px] !h-[100px] shrink-0"
                >
                  Subscribe
                </button>
              </div>
              {status !== 'idle' && (
                <p
                  role="status"
                  className={`mt-5 font-sans-ed text-[13px] ${
                    status === 'success' ? 'text-[#D2BFA4]' : 'text-[#F2C3B2]'
                  }`}
                >
                  {message}
                </p>
              )}
            </form>
          </div>

          {/* Right curated 2x2 tactile material moodboard (Kim Gordon signature board motif) */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end reveal-up">
            <div className="w-full max-w-[440px] aspect-square bg-[#F5F1E9] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
              <div className="grid grid-cols-2 grid-rows-2 gap-2.5 w-full h-full">
                <div className="overflow-hidden">
                  <img
                    src={EDITORIAL_PHOTOS.expCraft}
                    alt="Handwoven khadi cotton and muted terracotta thread on antique loom"
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="overflow-hidden">
                  <img
                    src={EDITORIAL_PHOTOS.destRajasthan}
                    alt="Carved sandstone jali archway and terracotta vessel"
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="overflow-hidden">
                  <img
                    src={EDITORIAL_PHOTOS.marqueeMoss}
                    alt="Damp mossy Himalayan slate and wild forest ferns"
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="overflow-hidden">
                  <img
                    src={EDITORIAL_PHOTOS.expArchitecture}
                    alt="Sunlit carved stone colonnade and emerald stepwell water"
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
