import { useState, type FormEvent } from 'react'
import { DESTINATIONS, EDITORIAL_PHOTOS, EXPERIENCES } from '../data/content'

export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    experience: '',
    message: '',
    consent: true,
  })
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle')
  const [feedback, setFeedback] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) {
      setStatus('error')
      setFeedback('Please share your name so we know how to address you.')
      return
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus('error')
      setFeedback('Please provide a valid email address.')
      return
    }
    if (!form.consent) {
      setStatus('error')
      setFeedback('Please confirm that we may respond to your inquiry.')
      return
    }
    setStatus('success')
    setFeedback(
      `Thank you, ${form.name.trim()}. We have received your inquiry and will respond thoughtfully within two days.`
    )
    setForm({
      name: '',
      email: '',
      phone: '',
      destination: '',
      experience: '',
      message: '',
      consent: true,
    })
  }

  const inputBase =
    'w-full h-[46px] bg-transparent border-0 border-b border-[#252820]/30 focus:border-[#263D32] px-0 font-serif-ed text-[20px] md:text-[21px] text-[#252820] placeholder:text-[#77766C] outline-none transition-colors rounded-none'

  return (
    <section
      id="contact"
      className="relative py-24 md:py-36 px-6 md:px-12 lg:px-16 bg-[#F5F1E9]"
    >
      <div className="max-w-[1320px] mx-auto">
        <p className="eyebrow text-[#77766C] text-center mb-16 md:mb-24 reveal-up">
          Every Journey Begins Somewhere.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left framed documentary courtyard photo (echoing Kim Gordon postcard photo) */}
          <div className="lg:col-span-5 reveal-up">
            <div className="overflow-hidden bg-[#E9E1D4] shadow-[0_22px_54px_rgba(37,40,32,0.10)] mb-7">
              <img
                src={EDITORIAL_PHOTOS.contactCourtyard}
                alt="Steaming hammered brass cups of masala chai resting on a carved teak bench inside a sunlit Indian village courtyard"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover object-center"
              />
            </div>
            <p className="font-serif-ed italic text-[20px] md:text-[22px] leading-[1.5] text-[#252820]/85 max-w-[440px]">
              Tell us what draws you to India. Let us help you discover a journey that stays with
              you long after you return.
            </p>
          </div>

          {/* Right minimal hairline-underline editorial inquiry form */}
          <div className="lg:col-span-7 reveal-up">
            <h2
              className="font-display text-[#252820] leading-none tracking-[0.03em] mb-10"
              style={{ fontSize: 'clamp(2.8rem, 5.2vw, 4.4rem)' }}
            >
              CONTACT
            </h2>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="c-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    placeholder="Your Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputBase}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="c-phone" className="sr-only">
                    Phone number
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="c-destination" className="sr-only">
                    Preferred destination
                  </label>
                  <select
                    id="c-destination"
                    value={form.destination}
                    onChange={(e) => setForm({ ...form, destination: e.target.value })}
                    className={`${inputBase} ${form.destination ? 'text-[#252820]' : 'text-[#77766C]'}`}
                  >
                    <option value="">Preferred Destination</option>
                    {DESTINATIONS.map((d) => (
                      <option key={d.slug} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                    <option value="Multi-Region">Multi-Region Journey</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="c-experience" className="sr-only">
                    Type of experience
                  </label>
                  <select
                    id="c-experience"
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    className={`${inputBase} ${form.experience ? 'text-[#252820]' : 'text-[#77766C]'}`}
                  >
                    <option value="">Type of Experience</option>
                    {EXPERIENCES.map((ex) => (
                      <option key={ex.id} value={ex.title}>
                        {ex.title
                          .toLowerCase()
                          .replace(/\b\w/g, (c) => c.toUpperCase())}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <label htmlFor="c-message" className="sr-only">
                  Your Message
                </label>
                <textarea
                  id="c-message"
                  rows={4}
                  placeholder="Your Message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="ruled-textarea w-full bg-transparent border-0 outline-none resize-none font-serif-ed text-[20px] md:text-[21px] text-[#252820] placeholder:text-[#77766C]"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4">
                <label className="inline-flex items-center gap-3 cursor-pointer font-serif-ed text-[17px] text-[#252820]/85 select-none">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="w-4 h-4 accent-[#263D32] cursor-pointer"
                  />
                  <span>I agree to be contacted by Tirtha India</span>
                </label>

                <button
                  type="submit"
                  className="self-start sm:self-auto px-9 py-3.5 rounded-full bg-[#252820] text-[#F5F1E9] font-serif-ed text-[14px] tracking-[0.18em] uppercase cursor-pointer hover:bg-[#263D32] transition-colors duration-300"
                >
                  Submit
                </button>
              </div>

              {status !== 'idle' && (
                <p
                  role="status"
                  className={`font-sans-ed text-[13px] pt-2 ${
                    status === 'success' ? 'text-[#263D32]' : 'text-[#A65E43]'
                  }`}
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
