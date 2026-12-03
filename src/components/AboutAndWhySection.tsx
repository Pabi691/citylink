import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ShieldCheck,
  Clock,
  Sparkles,
  ArrowRight,
  Phone,
  Award,
  Star,
} from 'lucide-react';
import { NumberTicker, TiltCard3D } from '../../citylink_movers_hero_section';
import {
  BUSINESS_INFO,
  COMPANY_STATS,
  WHY_CHOOSE_FEATURES,
} from '../data/siteData';
import {
  SpotlightCard,
  BorderBeamCard,
  ShinySectionBadge,
} from './MagicPrimitives';

const FEATURE_ICONS = [CheckCircle2, ShieldCheck, Clock, Sparkles];

export function AboutAndWhySection() {
  return (
    <>
      {/* ====================================================================
          ABOUT SECTION (Using Legacy about2.jpg + ablft1.png + Aceternity Tilt)
      ==================================================================== */}
      <section
        id="about"
        className="relative overflow-hidden border-t border-zinc-200/80 bg-zinc-50/60 py-16 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid-soft opacity-40"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Visual Showcase: Unified Magic UI BorderBeam Bento Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <TiltCard3D>
                <BorderBeamCard innerClassName="bg-gradient-to-br from-white via-rose-50/30 to-zinc-50 p-4 sm:p-5">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-dot-grid-soft opacity-45"
                  />

                  {/* Top Full-Width Team Photo (Zero Cropped Faces!) */}
                  <div className="relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm">
                    <img
                      src="/images/ablft1.png"
                      alt="Citylink Movers Edinburgh team carrying branded removal boxes"
                      className="h-56 sm:h-64 w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/80 via-white/15 to-transparent"
                    />
                    <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white/95 px-3 py-1 text-[11px] font-bold text-zinc-900 shadow-md backdrop-blur-md">
                      <Award className="h-3.5 w-3.5 text-red-600" />
                      <span>Edinburgh EH14 HQ · Family-Run</span>
                    </div>
                    <div className="absolute right-3 top-3 hidden sm:inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-emerald-700 shadow-md backdrop-blur-md">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span>5.0★ Google</span>
                    </div>
                  </div>

                  {/* Bottom Split Bento Row inside the same unified frame */}
                  <div className="relative mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="sm:col-span-5 flex items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-2.5 shadow-2xs">
                      <img
                        src="/images/about2.jpg"
                        alt="Citylink Movers specialist with trolley and boxes"
                        className="h-36 sm:h-40 w-full object-contain"
                      />
                    </div>

                    <div className="sm:col-span-7 flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-white/95 p-4 shadow-2xs">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                            Active 7 Days
                          </span>
                          <span className="rounded-md bg-red-50 px-2 py-0.5 text-[10px] font-extrabold text-red-600">
                            Est. Edinburgh
                          </span>
                        </div>
                        <p className="mt-2 text-2xl font-extrabold tracking-tight text-zinc-900">
                          24/7 <span className="text-red-600">Support</span>
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                          Dedicated local &amp; UK intercity coordinators from quote to key handover.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 border-t border-zinc-100 pt-2.5 text-[11px] font-bold text-zinc-800">
                        <span className="flex items-center gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>£5M Insured</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-red-600 shrink-0" />
                          <span>Fixed Quotes</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </BorderBeamCard>
              </TiltCard3D>
            </motion.div>

            {/* Right Story Copy (From DB `about` & `home` pages) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <ShinySectionBadge text="About Citylink Movers" />
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                Edinburgh’s Top House &amp; Commercial{' '}
                <span className="bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent">
                  Removals Company
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                We are a dedicated family-run removals business based in Edinburgh, the heart of Scotland. We make every local and UK intercity move effortless through genuine dedication, transparent fixed pricing, safe handling, and 24/7 customer support.
              </p>
              <p className="mt-3 text-base leading-relaxed text-zinc-600">
                Whether you are moving out of a fourth-floor tenement flat in Leith, relocating an office on George Street, transporting a grand piano from Morningside, or moving cross-border to London or Manchester, our uniformed crew treats your belongings like our own.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    title: 'Fixed Written Quotes',
                    sub: 'Transparent rates, zero hidden extras',
                  },
                  {
                    title: '£5M Public Liability',
                    sub: 'Goods-in-Transit cover included',
                  },
                  {
                    title: 'Free Packing Supplies',
                    sub: 'Boxes & protective covers on request',
                  },
                  {
                    title: '7-Day Dispatch (8am–10pm)',
                    sub: 'Local Edinburgh & UK intercity runs',
                  },
                ].map((pt) => (
                  <SpotlightCard key={pt.title} className="rounded-xl p-3.5">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-zinc-900">
                          {pt.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-zinc-500">
                          {pt.sub}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/about"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition-all hover:shadow-red-600/35"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer-sweep bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />
                  <span className="relative">Read Our Story</span>
                  <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-bold text-zinc-800 shadow-xs transition-colors hover:border-red-300 hover:text-red-600"
                >
                  <Phone className="h-4 w-4 text-red-600" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          WHY CHOOSE US (4 Spotlight Bento Cards — Light Theme)
      ==================================================================== */}
      <section className="relative bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <ShinySectionBadge text="Why Choose Us" />
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              Clients Satisfaction is{' '}
              <span className="bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent">
                Our Primary Focus
              </span>
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              We provide premium-quality removal services across Edinburgh and the UK with cost-effective solutions tailored to your timeline.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_FEATURES.map((feat, i) => {
              const Icon = FEATURE_ICONS[i % FEATURE_ICONS.length];
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full p-6 bg-gradient-to-b from-white to-zinc-50/50">
                    {/* Subtle Watermark Step */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 bottom-3 font-mono text-4xl font-black text-zinc-100 transition-colors group-hover:text-red-100"
                    >
                      0{i + 1}
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100 transition-colors group-hover:bg-red-600 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200/70">
                        {feat.badge}
                      </span>
                    </div>
                    <h3 className="relative mt-5 text-lg font-extrabold text-zinc-900 group-hover:text-red-600 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="relative mt-2 text-sm leading-relaxed text-zinc-600">
                      {feat.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          COMPANY BY NUMBERS STRIP (Light Theme BorderBeam Bento — NO Dark!)
      ==================================================================== */}
      <section className="relative py-8 sm:py-10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BorderBeamCard innerClassName="bg-gradient-to-r from-red-600 via-rose-600 to-red-600 p-7 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-100">
                  Track Record
                </p>
                <h3 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Our Company By Numbers
                </h3>
                <p className="mt-2 text-sm text-red-100">
                  Proven experience across Edinburgh tenements, Scottish storage &amp; UK-wide intercity moves.
                </p>
              </div>
              <div className="lg:col-span-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {COMPANY_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/30 bg-white/95 p-4 text-center shadow-lg shadow-red-950/10 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
                  >
                    <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-red-600">
                      <NumberTicker
                        value={stat.value}
                        suffix={stat.suffix}
                        decimals={stat.decimals ?? 0}
                      />
                    </p>
                    <p className="mt-1 text-xs font-bold text-zinc-700">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </BorderBeamCard>
        </div>
      </section>
    </>
  );
}
