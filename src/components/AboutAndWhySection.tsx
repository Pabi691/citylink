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
} from 'lucide-react';
import { NumberTicker } from '../../citylink_movers_hero_section';
import {
  BUSINESS_INFO,
  COMPANY_STATS,
  WHY_CHOOSE_FEATURES,
} from '../data/siteData';

const FEATURE_ICONS = [CheckCircle2, ShieldCheck, Clock, Sparkles];

export function AboutAndWhySection() {
  return (
    <>
      {/* ====================================================================
          ABOUT SECTION (Using Legacy about2.jpg + ablft1.png)
      ==================================================================== */}
      <section
        id="about"
        className="relative border-t border-zinc-200/80 bg-zinc-50/70 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Visual Showcase: Legacy about2.jpg + ablft1.png */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <div className="relative grid grid-cols-12 gap-4">
                <div className="col-span-7 overflow-hidden rounded-3xl border border-zinc-200 bg-white p-3 shadow-xl shadow-zinc-900/5">
                  <img
                    src="/images/about2.jpg"
                    alt="Citylink Movers Edinburgh team member with trolley and moving boxes"
                    className="h-72 sm:h-88 w-full rounded-2xl object-contain bg-white"
                  />
                </div>
                <div className="col-span-5 flex flex-col justify-between gap-4">
                  <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-2 shadow-lg shadow-zinc-900/5">
                    <img
                      src="/images/ablft1.png"
                      alt="Citylink Movers crew carrying branded boxes"
                      className="h-44 sm:h-52 w-full rounded-xl object-cover"
                    />
                  </div>
                  <div className="rounded-2xl border border-red-200/80 bg-gradient-to-br from-red-50 via-white to-rose-50/50 p-4 shadow-sm">
                    <p className="text-2xl font-extrabold text-red-600">24/7</p>
                    <p className="mt-0.5 text-xs font-bold text-zinc-900">
                      Edinburgh &amp; UK Support
                    </p>
                    <p className="mt-1 text-[11px] text-zinc-600">
                      Family-run service with fixed written quotes.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Story Copy (From DB `about` & `home` pages) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-600 shadow-xs">
                About Citylink Movers
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                Edinburgh’s Top House &amp; Commercial{' '}
                <span className="text-red-600">Removals Company</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                We are a dedicated family-run removals business based in Edinburgh, the heart of Scotland. We make every local and UK intercity move effortless through genuine dedication, transparent fixed pricing, safe handling, and 24/7 customer support.
              </p>
              <p className="mt-3 text-base leading-relaxed text-zinc-600">
                Whether you are moving out of a fourth-floor tenement flat in Leith, relocating an office on George Street, transporting a grand piano from Morningside, or moving cross-border to London or Manchester, our uniformed crew treats your belongings like our own.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  'Fixed Written Quotes — Zero Hidden Extras',
                  'Goods-in-Transit & £5M Public Liability',
                  'Free Packing Materials With Home Moves',
                  '7-Day Service (8am – 10pm) & Intercity Runs',
                ].map((pt) => (
                  <div
                    key={pt}
                    className="flex items-center gap-2.5 rounded-xl border border-zinc-200/80 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-800 shadow-2xs"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-red-600/20 transition-all hover:bg-red-700"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-bold text-zinc-800 transition-colors hover:border-red-300 hover:text-red-600"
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
          WHY CHOOSE US (4 Cards — Light Theme)
      ==================================================================== */}
      <section className="relative bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              Why Choose Us
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              Clients Satisfaction is{' '}
              <span className="text-red-600">Our Primary Focus</span>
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
                  className="group relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-gradient-to-b from-white to-zinc-50/70 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl hover:shadow-red-900/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100 group-hover:bg-red-600 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200/70">
                      {feat.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-zinc-900">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {feat.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          COMPANY BY NUMBERS STRIP (Light Theme Crimson & White Bento — NO Dark!)
      ==================================================================== */}
      <section className="relative py-8 sm:py-10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-red-200/80 bg-gradient-to-r from-red-600 via-rose-600 to-red-600 p-8 sm:p-10 shadow-xl shadow-red-600/15">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)',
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
                    className="rounded-2xl border border-white/25 bg-white/95 p-4 text-center shadow-sm backdrop-blur-sm"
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
          </div>
        </div>
      </section>
    </>
  );
}
