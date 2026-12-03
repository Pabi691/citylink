import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Phone,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { TiltCard3D } from '../../citylink_movers_hero_section';
import { BUSINESS_INFO, TESTIMONIALS } from '../data/siteData';
import {
  SpotlightCard,
  BorderBeamCard,
  ShinySectionBadge,
} from './MagicPrimitives';

export function TestimonialsAndPlanSection({
  onScrollToQuote,
}: {
  onScrollToQuote?: () => void;
}) {
  const [activePage, setActivePage] = useState(0);
  const pageSize = 2;
  const totalPages = Math.ceil(TESTIMONIALS.length / pageSize);
  const visibleTestimonials = TESTIMONIALS.slice(
    activePage * pageSize,
    activePage * pageSize + pageSize
  );

  return (
    <>
      {/* ====================================================================
          TESTIMONIALS + REAL CITYLINK LORRY SHOWCASE (City-Link-lory.jpg & rew1.png)
      ==================================================================== */}
      <section
        id="testimonial"
        className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left: Testimonials Slider & Google Reviews Badge */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <ShinySectionBadge text="Testimonials" />
                  <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                    What Our{' '}
                    <span className="bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent">
                      Clients Say
                    </span>
                  </h2>
                </div>

                {/* Google 5.0 Badge */}
                <a
                  href={BUSINESS_INFO.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-2xl border border-zinc-200/90 bg-white px-3.5 py-2 shadow-sm transition-all hover:border-red-200 hover:shadow-md"
                >
                  <img
                    src="/images/googlelogo.png"
                    alt="Google Reviews"
                    className="h-5 w-auto object-contain"
                  />
                  <div className="leading-tight">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-extrabold text-zinc-900">5.0</span>
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} className="h-3 w-3 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-[10px] font-semibold text-zinc-500">
                      Verified Google Reviews
                    </p>
                  </div>
                </a>
              </div>

              {/* Animated Testimonial Spotlight Cards */}
              <div className="mt-8 space-y-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePage}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28 }}
                    className="space-y-4"
                  >
                    {visibleTestimonials.map((t) => (
                      <SpotlightCard
                        key={t.id}
                        className="bg-gradient-to-br from-white to-zinc-50/70 p-6"
                      >
                        <Quote className="absolute right-5 top-5 h-8 w-8 text-red-100" />
                        <div className="flex items-center gap-1 text-amber-400 mb-3">
                          {[...Array(t.rating)].map((_, idx) => (
                            <Star key={idx} className="h-4 w-4 fill-amber-400" />
                          ))}
                        </div>
                        <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700">
                          “{t.quote}”
                        </p>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-rose-600 text-xs font-extrabold text-white shadow-xs">
                              {t.initial}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-zinc-900">
                                {t.author}
                              </p>
                              <p className="text-[11px] font-medium text-zinc-500">
                                {t.route}
                              </p>
                            </div>
                          </div>
                          <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-red-700 ring-1 ring-red-100">
                            {t.service}
                          </span>
                        </div>
                      </SpotlightCard>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Controls + See All Reviews */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous reviews"
                    onClick={() =>
                      setActivePage((p) => (p - 1 + totalPages) % totalPages)
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 shadow-2xs transition-colors hover:border-red-300 hover:text-red-600 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-1.5 px-1">
                    {Array.from({ length: totalPages }).map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Page ${idx + 1}`}
                        onClick={() => setActivePage(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          activePage === idx
                            ? 'w-6 bg-red-600'
                            : 'w-2 bg-zinc-300 hover:bg-zinc-400'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    aria-label="Next reviews"
                    onClick={() => setActivePage((p) => (p + 1) % totalPages)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 shadow-2xs transition-colors hover:border-red-300 hover:text-red-600 cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <Link
                  to="/testimonial"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-red-600 hover:text-red-700"
                >
                  <span>Read All Client Reviews</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Legacy UK Skyline Vector (rew1.png) */}
              <div className="mt-8 pt-4 border-t border-zinc-100">
                <img
                  src="/images/rew1.png"
                  alt="UK Intercity Skyline — Edinburgh to London Removals"
                  className="h-20 sm:h-24 w-auto object-contain opacity-90"
                />
              </div>
            </div>

            {/* Right: Real Branded Lorry Image inside Aceternity 3D Tilt + BorderBeam */}
            <div className="lg:col-span-6">
              <TiltCard3D>
                <BorderBeamCard innerClassName="bg-gradient-to-br from-white via-rose-50/25 to-zinc-50 p-3">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src="/images/City-Link-lory.jpg"
                      alt="Citylink Movers Branded Intercity Lorry in Edinburgh"
                      className="h-[340px] sm:h-[420px] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/95 px-3 py-1.5 text-xs font-bold text-zinc-900 shadow-lg backdrop-blur-md"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      <span>60+ Verified 5★ Reviews</span>
                    </motion.div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 border border-zinc-100">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
                      <div>
                        <p className="text-xs font-extrabold text-zinc-900">
                          Dedicated Citylink Fleet — Edinburgh EH14
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          Tail-lift lorries, Luton vans &amp; padded furniture transit
                        </p>
                      </div>
                    </div>
                    <a
                      href={BUSINESS_INFO.googleReviewsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                    >
                      <span>5.0★ Google</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </BorderBeamCard>
              </TiltCard3D>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          "HAVE A PLAN TO MOVE" CTA SECTION (Light Theme + BorderBeam + plan1.png)
      ==================================================================== */}
      <section className="relative py-12 sm:py-16 bg-zinc-50/70 border-y border-zinc-200/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid-soft opacity-40"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BorderBeamCard innerClassName="bg-gradient-to-r from-white via-rose-50/40 to-white px-6 py-8 sm:px-10 sm:py-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <ShinySectionBadge text="Ready When You Are" />
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                  Have A Plan To{' '}
                  <span className="bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent">
                    Move?
                  </span>
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-zinc-600">
                  Looking to relocate your home, office, piano, or furniture? Contact Citylink Movers for efficient removals and storage solutions. Whether it’s a local Edinburgh move or a cross-country UK relocation, our experienced crew ensures a seamless transition.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onScrollToQuote
                        ? onScrollToQuote()
                        : window.scrollTo({ top: 0, behavior: 'smooth' })
                    }
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/25 transition-all hover:shadow-red-600/40 cursor-pointer"
                  >
                    <div className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer-sweep bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                    <span className="relative">GET A QUOTE</span>
                    <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3.5 text-sm font-bold text-zinc-900 shadow-xs hover:border-red-300 hover:text-red-600"
                  >
                    <Phone className="h-4 w-4 text-red-600" />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <img
                  src="/images/plan1.png"
                  alt="Citylink Movers friendly team member leaning on branded moving box"
                  className="h-60 sm:h-72 w-auto object-contain drop-shadow-lg transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </BorderBeamCard>
        </div>
      </section>
    </>
  );
}
