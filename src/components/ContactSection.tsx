import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { DESTINATIONS, EDITORIAL_PHOTOS, EXPERIENCES } from '../data/content'
import { CONTACT_CONFIG, getMailtoUrl, getTelUrl, getWhatsAppUrl } from '../config/contact'
import { WhatsAppIcon } from './WhatsAppIcon'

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
      `Thank you, ${form.name.trim()}. We have recorded your note locally — for an immediate reply, feel free to reach us directly on WhatsApp or email above.`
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
        {/* Section Heading & Supporting Narrative */}
        <div className="text-center max-w-[780px] mx-auto mb-16 md:mb-24 reveal-up">
          <p className="eyebrow text-[#77766C] mb-6">Every Journey Begins Somewhere</p>
          <h2
            className="font-serif-ed font-light text-[#252820] leading-[1.06] tracking-[-0.02em] mb-6"
            style={{ fontSize: 'clamp(2.55rem, 5.2vw, 4.55rem)' }}
          >
            Let’s Begin <em className="italic font-light text-[#263D32]">Your Journey</em>
          </h2>
          <p className="font-serif-ed font-light text-[20px] md:text-[22px] leading-[1.58] text-[#252820]/82">
            Every meaningful journey begins with a conversation. Whether you’re looking to explore
            the ancient landscapes of India, experience traditional yoga, or reconnect with yourself
            through mindful travel, we’d love to hear from you.
          </p>
        </div>

        {/* Three Editorial Direct-Contact Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[#252820]/16 mb-20 md:mb-28 reveal-up">
          {/* WhatsApp */}
          <div className="py-10 md:py-12 md:pr-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#252820]/14">
            <div>
              <div className="flex items-center gap-2.5 mb-5 text-[#263D32]">
                <WhatsAppIcon className="w-[18px] h-[18px]" />
                <span className="font-sans-ed text-[11px] tracking-[0.26em] uppercase text-[#77766C]">
                  WhatsApp
                </span>
              </div>
              <h3 className="font-serif-ed font-normal text-[30px] md:text-[33px] leading-[1.12] text-[#252820] mb-3">
                Chat With Us
              </h3>
              <p className="font-sans-ed font-light text-[15px] leading-[1.7] text-[#252820]/78 mb-5 max-w-[330px]">
                Have a question or want to discuss your journey? Connect with us directly on
                WhatsApp.
              </p>
              <p className="font-serif-ed text-[19px] text-[#77766C] mb-7">
                {CONTACT_CONFIG.whatsappDisplay}
              </p>
            </div>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start ed-link font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#252820] hover:text-[#263D32] transition-colors no-underline"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </a>
          </div>

          {/* Phone */}
          <div className="py-10 md:py-12 md:px-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#252820]/14">
            <div>
              <div className="flex items-center gap-2.5 mb-5 text-[#263D32]">
                <Phone className="w-[17px] h-[17px]" strokeWidth={1.5} />
                <span className="font-sans-ed text-[11px] tracking-[0.26em] uppercase text-[#77766C]">
                  Phone
                </span>
              </div>
              <h3 className="font-serif-ed font-normal text-[30px] md:text-[33px] leading-[1.12] text-[#252820] mb-3">
                Give Us a Call
              </h3>
              <p className="font-sans-ed font-light text-[15px] leading-[1.7] text-[#252820]/78 mb-5 max-w-[330px]">
                Speak with us directly and let us help you plan your next experience.
              </p>
              <p className="font-serif-ed text-[19px] text-[#77766C] mb-7">
                {CONTACT_CONFIG.phoneDisplay}
              </p>
            </div>
            <a
              href={getTelUrl()}
              className="self-start ed-link font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#252820] hover:text-[#263D32] transition-colors no-underline"
            >
              <span>Call Us</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </a>
          </div>

          {/* Email */}
          <div className="py-10 md:py-12 md:pl-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-5 text-[#A65E43]">
                <Mail className="w-[17px] h-[17px]" strokeWidth={1.5} />
                <span className="font-sans-ed text-[11px] tracking-[0.26em] uppercase text-[#77766C]">
                  Email
                </span>
              </div>
              <h3 className="font-serif-ed font-normal text-[30px] md:text-[33px] leading-[1.12] text-[#252820] mb-3">
                Write to Us
              </h3>
              <p className="font-sans-ed font-light text-[15px] leading-[1.7] text-[#252820]/78 mb-5 max-w-[330px]">
                Share your ideas, questions or travel interests. We would love to hear from you.
              </p>
              <p className="font-serif-ed text-[19px] text-[#77766C] mb-7 break-all">
                {CONTACT_CONFIG.email}
              </p>
            </div>
            <a
              href={getMailtoUrl()}
              className="self-start ed-link font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#252820] hover:text-[#A65E43] transition-colors no-underline"
            >
              <span>Send an Email</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </a>
          </div>
        </div>

        {/* Supporting Courtyard Photo & Hairline-Underline Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <div className="lg:col-span-5 reveal-up">
            <div className="overflow-hidden bg-[#E9E1D4] shadow-[0_22px_54px_rgba(37,40,32,0.10)] mb-7">
              <img
                src={EDITORIAL_PHOTOS.contactCourtyard}
                alt="Steaming hammered brass cups of masala chai resting on a carved teak bench inside a sunlit Indian village courtyard"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover object-center"
              />
            </div>
            <p className="font-serif-ed italic text-[20px] md:text-[22px] leading-[1.5] text-[#252820]/85 max-w-[440px] mb-5">
              Tell us what draws you to India. Let us help you discover a journey that stays with
              you long after you return.
            </p>
            <a
              href={CONTACT_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 ed-link font-sans-ed text-[11px] tracking-[0.22em] uppercase text-[#77766C] hover:text-[#263D32] transition-colors no-underline"
            >
              <span>Follow {CONTACT_CONFIG.instagramHandle} on Instagram</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>
          </div>

          <div className="lg:col-span-7 reveal-up">
            <h3
              className="font-display text-[#252820] leading-none tracking-[0.03em] mb-10"
              style={{ fontSize: 'clamp(2.4rem, 4.6vw, 3.85rem)' }}
            >
              SEND AN ENQUIRY
            </h3>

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
                        {ex.title.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}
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
                  <span>I agree to be contacted by {CONTACT_CONFIG.brandName}</span>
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
