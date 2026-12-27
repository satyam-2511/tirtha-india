import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ArrowDown } from 'lucide-react'
import { EDITORIAL_PHOTOS, FLOATING_COLLAGE, UPLOADED_PHOTOS } from '../data/content'
import { MarqueeDivider } from '../components/MarqueeDivider'
import { ExperiencesSection } from '../components/ExperiencesSection'
import { DestinationsSection } from '../components/DestinationsSection'
import { JournalSection } from '../components/JournalSection'
import { NewsletterSection } from '../components/NewsletterSection'
import { ContactSection } from '../components/ContactSection'

gsap.registerPlugin(ScrollTrigger)

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let lenis: Lenis | null = null
    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })
      lenis.on('scroll', ScrollTrigger.update)
      const raf = (time: number) => {
        lenis?.raf(time * 1000)
      }
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      const cleanupLenis = () => {
        gsap.ticker.remove(raf)
        lenis?.destroy()
      }

      const ctx = gsap.context(() => {
        // 1. Subtle Hero entrance choreography
        gsap.from('.hero-stagger', {
          y: 34,
          opacity: 0,
          duration: 1.1,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })

        // 2. Hero parallax image
        gsap.to('.hero-bg-img', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })

        // 3. Upward float parallax on scroll-driven collage images
        gsap.utils.toArray<HTMLElement>('.float-photo').forEach((el, idx) => {
          const drift = idx % 2 === 0 ? -90 : -130
          gsap.to(el, {
            y: drift,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
            },
          })
        })

        // 4. Parallax accent portraits in Our Vision spread
        gsap.utils.toArray<HTMLElement>('.vision-float').forEach((el, idx) => {
          gsap.to(el, {
            y: idx % 2 === 0 ? -65 : 45,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          })
        })

        // 5. Full-bleed marquee background parallax
        gsap.utils.toArray<HTMLElement>('.parallax-bg').forEach((bg) => {
          gsap.to(bg, {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: bg.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          })
        })

        // 6. Clip-path image reveal animations
        gsap.utils.toArray<HTMLElement>('.img-reveal-box').forEach((box) => {
          gsap.fromTo(
            box,
            { clipPath: 'inset(7% 0% 7% 0% round 16px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: box,
                start: 'top 86%',
                once: true,
              },
            }
          )
        })

        // 7. Gentle editorial text reveal
        gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 93%',
              once: true,
            },
          })
        })
      }, rootRef)

      return () => {
        ctx.revert()
        cleanupLenis()
      }
    }
  }, [])

  return (
    <div ref={rootRef} className="bg-[#F5F1E9] text-[#252820]">
      {/* SECTION 02 — CINEMATIC ARCH-FRAMED HERO (Kim Gordon signature composition) */}
      <section className="hero-section relative w-full h-[100svh] min-h-[640px] max-h-[1040px] bg-[#F5F1E9] overflow-hidden">
        <div className="relative w-full h-full hero-arch overflow-hidden bg-[#21221D]">
          <img
            src={EDITORIAL_PHOTOS.heroHimalayas}
            alt="Dawn mist drifting across a serene Indian Himalayan valley with a stone temple and emerald river"
            className="hero-bg-img absolute inset-0 w-full h-[114%] -top-[4%] object-cover object-center"
          />
          {/* Subtle atmospheric scrim ensuring crisp editorial typography contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1A211C]/48 via-[#1A211C]/38 to-[#1A211C]/62"
          />

          {/* Centered Editorial Overlay */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 md:px-10 pt-16">
            <p className="hero-stagger font-sans-ed text-[11px] md:text-[12px] tracking-[0.44em] uppercase text-[#F5F1E9]/92 mb-5 md:mb-6">
              Tirtha India
            </p>

            <h1
              className="hero-stagger font-serif-ed font-light uppercase text-[#F5F1E9] leading-[0.98] tracking-[0.02em] max-w-[1060px] m-0"
              style={{ fontSize: 'clamp(2.85rem, 7.6vw, 6.65rem)' }}
            >
              Discover <em className="italic lowercase font-light pr-1">the</em>
              <br className="hidden sm:block" /> Soul of India.
            </h1>

            <p className="hero-stagger mt-6 md:mt-8 font-serif-ed font-light text-[18px] sm:text-[21px] md:text-[23px] leading-[1.48] text-[#F5F1E9]/90 max-w-[630px]">
              Beyond destinations and distances lies a world of ancient wisdom, living traditions
              and extraordinary experiences. Journey through India, where every path has a story to
              tell.
            </p>

            <div className="hero-stagger mt-9 md:mt-11 flex flex-wrap items-center justify-center gap-6 md:gap-8">
              <a
                href="#destinations"
                className="px-8 py-3.5 rounded-full border border-[#F5F1E9]/85 bg-[#F5F1E9]/10 backdrop-blur-[2px] text-[#F5F1E9] font-sans-ed text-[11px] tracking-[0.24em] uppercase hover:bg-[#F5F1E9] hover:text-[#252820] transition-all duration-400 no-underline"
              >
                Explore the Journey
              </a>
              <a
                href="#philosophy"
                className="ed-link text-[#F5F1E9] font-sans-ed text-[11px] tracking-[0.24em] uppercase no-underline py-1"
              >
                Our Philosophy
              </a>
            </div>
          </div>

          {/* Quiet Scroll Prompt */}
          <a
            href="#philosophy"
            aria-label="Scroll to Philosophy"
            className="hidden sm:flex flex-col items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 z-10 text-[#F5F1E9]/75 hover:text-[#F5F1E9] transition-colors no-underline"
          >
            <span className="font-sans-ed text-[10px] tracking-[0.3em] uppercase">Scroll</span>
            <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.3} />
          </a>
        </div>
      </section>

      {/* SECTION 03 — INTRODUCTION / BRAND PHILOSOPHY + SCROLL-DRIVEN COLLAGE (Kim Gordon 01_float motif) */}
      <section
        id="philosophy"
        className="relative bg-[#F5F1E9] pt-20 pb-20 md:pt-28 md:pb-28 overflow-x-clip"
      >
        {/* Desktop: tall scroll-canvas with sticky centered quote + real uploaded yoga photos floating gently past */}
        <div className="hidden lg:block relative min-h-[250vh] max-w-[1440px] mx-auto">
          {/* Sticky Centered Editorial Pull-Quote */}
          <div className="sticky top-0 h-screen flex flex-col items-center justify-center text-center px-8 pointer-events-none z-10">
            <p className="eyebrow text-[#77766C] mb-8">Brand Philosophy</p>
            <h2
              className="font-serif-ed font-light text-[#252820] leading-[1.08] tracking-[-0.015em] max-w-[600px]"
              style={{ fontSize: 'clamp(2.35rem, 4.1vw, 3.65rem)' }}
            >
              “Travel is more than a journey. It is a way of{' '}
              <em className="italic font-light text-[#263D32]">discovering life.</em>”
            </h2>
            <p className="mt-6 font-serif-ed italic text-[21px] leading-[1.52] text-[#77766C] max-w-[490px]">
              Travel is not just about visiting places; it is about learning to live, experience,
              and connect with the roots of a place.
            </p>
          </div>

          {/* Floating Uploaded Yoga Photography Lanes */}
          <div className="absolute inset-0 pointer-events-none">
            {FLOATING_COLLAGE.map((item, idx) => (
              <figure
                key={idx}
                className={`float-photo absolute ${item.widthClass} shadow-[0_24px_60px_rgba(37,40,32,0.12)] overflow-hidden bg-[#E9E1D4] m-0`}
                style={{
                  top: item.top,
                  ...(item.side === 'left' ? { left: item.offset } : { right: item.offset }),
                }}
              >
                <div className={`${item.aspectClass} w-full overflow-hidden`}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>

        {/* Tablet & Mobile: Clean Asymmetrical Magazine Spread with Uploaded Photos */}
        <div className="lg:hidden max-w-[820px] mx-auto px-6 md:px-10">
          <p className="eyebrow text-[#77766C] mb-6 text-center">Brand Philosophy</p>
          <h2
            className="font-serif-ed font-light text-center text-[#252820] leading-[1.1] tracking-[-0.015em] mb-6"
            style={{ fontSize: 'clamp(2.15rem, 6vw, 3.1rem)' }}
          >
            “Travel is more than a journey. It is a way of{' '}
            <em className="italic font-light text-[#263D32]">discovering life.</em>”
          </h2>
          <p className="font-serif-ed italic text-center text-[20px] leading-[1.55] text-[#77766C] max-w-[560px] mx-auto mb-12">
            Travel is not just about visiting places; it is about learning to live, experience, and
            connect with the roots of a place.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
            <div className="sm:col-span-7 overflow-hidden rounded-[8px] shadow-md">
              <img
                src={UPLOADED_PHOTOS.gangaMudraBalance}
                alt="Standing yoga balance with Chin Mudra above the emerald Ganga river"
                loading="lazy"
                className="w-full aspect-[3/2] object-cover"
              />
            </div>
            <div className="sm:col-span-5 sm:mt-10 overflow-hidden rounded-[8px] shadow-md">
              <img
                src={UPLOADED_PHOTOS.waterfallTreePose}
                alt="Tree pose beside a sunlit Himalayan waterfall"
                loading="lazy"
                className="w-full aspect-[2/3] object-cover"
              />
            </div>
            <div className="sm:col-span-6 overflow-hidden rounded-[8px] shadow-md">
              <img
                src={UPLOADED_PHOTOS.gangaPigeon}
                alt="King pigeon pose on a boulder along the Ganga"
                loading="lazy"
                className="w-full aspect-[3/2] object-cover"
              />
            </div>
            <div className="sm:col-span-6 overflow-hidden rounded-[8px] shadow-md">
              <img
                src={UPLOADED_PHOTOS.gangaWarrior}
                alt="Warrior III overlooking the Himalayan valley"
                loading="lazy"
                className="w-full aspect-[5/4] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — OUR VISION (Kim Gordon Experience Spread motif) */}
      <section
        id="vision"
        className="relative py-28 md:py-40 px-6 md:px-12 lg:px-16 bg-[#F5F1E9] overflow-x-clip"
      >
        {/* Subtle floating edge accent photos on wide screens */}
        <div
          aria-hidden="true"
          className="hidden 2xl:block vision-float absolute top-28 left-0 w-[170px] aspect-[2/3] overflow-hidden shadow-[0_18px_40px_rgba(37,40,32,0.10)]"
        >
          <img
            src={UPLOADED_PHOTOS.gangaPigeon}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="hidden 2xl:block vision-float absolute top-32 right-0 w-[165px] aspect-[2/3] overflow-hidden shadow-[0_18px_40px_rgba(37,40,32,0.10)]"
        >
          <img
            src={UPLOADED_PHOTOS.gangaSplit}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-[1180px] mx-auto">
          <div className="text-center max-w-[900px] mx-auto mb-16 md:mb-24">
            <p className="eyebrow text-[#77766C] mb-8 reveal-up">Our Vision</p>
            <h2
              className="font-serif-ed font-light text-[#252820] leading-[1.04] tracking-[-0.02em] m-0 reveal-up"
              style={{ fontSize: 'clamp(2.55rem, 5.8vw, 5.15rem)' }}
            >
              Discover <em className="italic font-light text-[#263D32]">the Soul</em> of India
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Airy multi-paragraph editorial serif column */}
            <div className="lg:col-span-6 lg:col-start-2 space-y-8 font-serif-ed font-light text-[22px] md:text-[26px] leading-[1.46] text-[#252820]/92 reveal-up">
              <p>
                Inspired by the timeless wisdom of India, we journey into the heart of an ancient
                civilisation where spirituality, nature, culture and tradition exist in a beautiful
                harmony.
              </p>
              <p>
                From the sacred silence of the Himalayas and forgotten mountain villages to the
                royal heritage of Rajasthan, the living traditions of tribal communities, the
                ancient temples of Hampi, the sacred landscapes of Odisha, and the spiritual
                heartlands of Uttar Pradesh and Bihar — we seek the India that lives{' '}
                <em className="italic">beyond monuments and maps.</em>
              </p>
              <p className="text-[19px] md:text-[21px] leading-[1.6] text-[#252820]/82">
                Through traditional Hatha Yoga, yogic living, meditation, ancient architecture,
                indigenous arts, craftsmanship and meaningful encounters with local communities, we
                invite travellers to experience the deeper essence of this land.
              </p>
              <p className="text-[19px] md:text-[21px] leading-[1.6] text-[#252820]/82">
                Every journey is an opportunity to slow down, reconnect with nature, honour ancient
                knowledge and discover the wisdom woven into everyday Indian life.
              </p>
              <p className="text-[19px] md:text-[21px] leading-[1.6] text-[#252820]/82">
                We believe travel can be more than an outward journey — it can become an inward
                awakening, a meeting of cultures, and a return to something timeless within us.
              </p>
              <p className="pt-4 border-t border-[#252820]/16 font-serif-ed italic text-[23px] md:text-[27px] leading-[1.35] text-[#263D32]">
                Walk the ancient paths. Embrace the wisdom of the land. Journey within.
              </p>
            </div>

            {/* Right-anchored photograph (Kim Gordon kim_door_crop position) */}
            <div className="lg:col-span-5 lg:mt-20 reveal-up">
              <figure className="m-0 overflow-hidden shadow-[0_24px_60px_rgba(37,40,32,0.12)] bg-[#E9E1D4]">
                <div className="aspect-[5/4] w-full overflow-hidden">
                  <img
                    src={UPLOADED_PHOTOS.gangaWarrior}
                    alt="Warrior III held serenely high above the Himalayan river valley"
                    loading="lazy"
                    className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-1000"
                  />
                </div>
                <figcaption className="px-5 py-3.5 bg-[#E9E1D4]/70 font-sans-ed text-[11px] tracking-[0.2em] uppercase text-[#252820]/75">
                  Himalayan Valley · Morning Sadhana
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE DIVIDER #1 — Dark carved teakwood + white jasmine + vertical inset portrait */}
      <MarqueeDivider
        word="Journey Within"
        bgImage={EDITORIAL_PHOTOS.marqueeWood}
        bgAlt="Dark weathered Indian teakwood sanctuary planks with delicate white jasmine blossoms"
        insetImage={UPLOADED_PHOTOS.waterfallTreePose}
        insetAlt="Tree pose practised beneath sunlit forest canopy beside a mossy Himalayan waterfall"
        insetCaption="Rishikesh · Sacred Waters"
      />

      {/* SECTION 06 — EXPERIENCES (Kim Gordon Innovations motif) */}
      <ExperiencesSection />

      {/* MARQUEE DIVIDER #2 — Lush dark moss & ferns + vertical inset portrait */}
      <MarqueeDivider
        word="Destinations"
        bgImage={EDITORIAL_PHOTOS.marqueeMoss}
        bgAlt="Deep forest-green mossy Himalayan stone and wild ferns after morning rain"
        insetImage={EDITORIAL_PHOTOS.destRajasthan}
        insetAlt="Sunlit carved sandstone archway and terracotta vessel inside a Rajasthani haveli"
        insetCaption="Six Sacred Regions"
        slow
      />

      {/* SECTION 05 — DESTINATIONS / SELECTED JOURNEYS (Kim Gordon Selected Works motif) */}
      <DestinationsSection />

      {/* SECTION 07 — A JOURNEY WITHIN (Cinematic full-width reflection using user photo 7.jpg) */}
      <section className="relative w-full min-h-[76vh] md:min-h-[86vh] flex items-center overflow-hidden bg-[#1E2B24]">
        <img
          src={UPLOADED_PHOTOS.gangaBackbendSky}
          alt="Low lunge yoga backbend turned skyward beside serene emerald waters of the Ganga"
          loading="lazy"
          className="parallax-bg absolute inset-0 w-full h-[116%] -top-[8%] object-cover object-[70%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#17231C]/82 via-[#17231C]/52 to-[#17231C]/18"
        />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 md:px-12 lg:px-16 py-24">
          <div className="max-w-[680px] reveal-up">
            <p className="eyebrow text-[#D2BFA4] mb-8">A Journey Within</p>
            <div
              className="space-y-6 font-serif-ed font-light text-[#F5F1E9] leading-[1.3]"
              style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.75rem)' }}
            >
              <p>
                Where every path leads to an ancient story, and every journey brings you closer to
                the self.
              </p>
              <p className="italic text-[#E9E1D4]">
                Traverse the ancient earth. Embrace its timeless wisdom. Return to the sacred
                within.
              </p>
              <p className="text-[1.15rem] md:text-[1.45rem] font-light text-[#F5F1E9]/85 leading-[1.55] pt-3">
                From the vastness of the land to the depths of the soul — a journey through India,
                a pilgrimage within.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — TRAVEL PHILOSOPHY / CLOSING STATEMENT */}
      <section className="relative py-28 md:py-40 px-6 md:px-12 lg:px-16 bg-[#E9E1D4] overflow-hidden">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 reveal-up">
            <p className="eyebrow text-[#A65E43] mb-9">The Pilgrim’s Path</p>
            <div
              className="space-y-6 font-serif-ed font-light text-[#252820] leading-[1.18] tracking-[-0.015em]"
              style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.35rem)' }}
            >
              <p>Become the pilgrim; let the journey reveal the self.</p>
              <p className="italic text-[#263D32]">
                Walk as a wanderer, travel as a pilgrim, return as your true self.
              </p>
              <p>Lose yourself in the ancient paths; find yourself in the eternal.</p>
              <p className="pt-4 border-t border-[#252820]/16 text-[1.45rem] md:text-[2rem] text-[#252820]/82 leading-[1.35]">
                Let the land be your teacher, the journey your pilgrimage, and the soul your
                destination.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 reveal-up">
            <div className="relative overflow-hidden rounded-[14px] shadow-[0_28px_64px_rgba(37,40,32,0.14)] bg-[#D2BFA4]/40">
              <img
                src={UPLOADED_PHOTOS.gangaMudraBalance}
                alt="Traditional standing yoga pose with Chin Mudra bathed in golden Himalayan river light"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover object-[center_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — JOURNAL / STORIES FROM THE LAND */}
      <JournalSection />

      {/* SECTION 10 — NEWSLETTER (Deep forest green band + circular button + moodboard) */}
      <NewsletterSection />

      {/* SECTION 11 — CONTACT / PLAN YOUR JOURNEY */}
      <ContactSection />
    </div>
  )
}
