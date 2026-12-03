import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ArrowRight,
  ChevronDown,
  BookOpen,
  Calendar,
  Truck,
  HelpCircle,
} from 'lucide-react';
import {
  AREAS_COVERED,
  UK_INTERCITY_HUBS,
  FAQS,
  BLOG_POSTS,
} from '../data/siteData';
import { SpotlightCard, ShinySectionBadge } from './MagicPrimitives';

export function CoverageAndFaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredBlogs = BLOG_POSTS.slice(0, 3);

  return (
    <>
      {/* ====================================================================
          EDINBURGH NEIGHBOURHOODS & UK INTERCITY COVERAGE
      ==================================================================== */}
      <section className="relative bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <ShinySectionBadge
                icon={<MapPin className="h-3.5 w-3.5 text-red-600" />}
                text="Areas We Cover"
              />
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                Local Edinburgh Experts &amp;{' '}
                <span className="bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent">
                  UK Intercity Routes
                </span>
              </h2>
              <p className="mt-3 text-base text-zinc-600">
                Serving every Edinburgh postcode from EH1 to EH17 alongside daily and weekly dedicated intercity routes across Scotland and England.
              </p>
            </div>
            <SpotlightCard className="px-4 py-3 bg-zinc-50/70">
              <div className="flex items-center gap-3">
                <img
                  src="/images/moving-truck.png"
                  alt="Intercity removals lorry on UK highway"
                  className="h-12 w-20 rounded-lg object-cover"
                />
                <div>
                  <p className="text-xs font-extrabold text-zinc-900">
                    Edinburgh ↔ UK Nationwide
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Full-load &amp; cost-saving part-load runs
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* 4 Dedicated Neighbourhood Spotlight Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AREAS_COVERED.map((area, idx) => (
              <motion.div
                key={area.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="h-full"
              >
                <SpotlightCard className="h-full flex flex-col justify-between">
                  <div>
                    <div className="relative h-44 overflow-hidden bg-zinc-100">
                      <img
                        src={area.image}
                        alt={area.headline}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent"
                      />
                      <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-zinc-200/80 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-zinc-900 shadow-sm backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                        {area.postcodes.split('·')[0].trim()}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-extrabold text-zinc-900 group-hover:text-red-600 transition-colors">
                        Removals in {area.name}
                      </h3>
                      <p className="mt-1.5 text-xs font-medium text-zinc-500">
                        {area.postcodes}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 line-clamp-3">
                        {area.subheadline}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <Link
                      to={area.slug}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-bold text-zinc-800 transition-all hover:border-red-600 hover:bg-red-600 hover:text-white"
                    >
                      <span>Explore {area.name} Moves</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* Intercity UK Corridors Bento Strip */}
          <div className="mt-10 rounded-3xl border border-zinc-200/90 bg-gradient-to-br from-zinc-50/90 via-white to-rose-50/30 p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-600">
                  <Truck className="h-4 w-4" />
                </span>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900">
                  Regular UK Intercity Corridors
                </h3>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-200/70">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Active Daily Routes
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {UK_INTERCITY_HUBS.map((hub) => (
                <SpotlightCard key={hub.city} className="rounded-xl p-3.5">
                  <div className="flex items-center justify-between gap-1">
                    <p className="text-sm font-extrabold text-zinc-900 group-hover:text-red-600 transition-colors">
                      {hub.city}
                    </p>
                    <span className="h-2 w-2 rounded-full bg-red-500/70 group-hover:bg-red-600" />
                  </div>
                  <p className="text-[11px] font-bold text-red-600">{hub.region}</p>
                  <p className="mt-0.5 text-[11px] text-zinc-500">{hub.routeNote}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          FAQ ACCORDION & LATEST MOVING GUIDES FROM DATABASE
      ==================================================================== */}
      <section className="relative border-t border-zinc-200/80 bg-zinc-50/60 py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid opacity-35"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Interactive FAQ */}
            <div className="lg:col-span-6">
              <ShinySectionBadge
                icon={<HelpCircle className="h-3.5 w-3.5 text-red-600" />}
                text="Frequently Asked Questions"
              />
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900">
                Everything You Need to Know Before Moving Day
              </h2>

              <div className="mt-6 space-y-3">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                        isOpen
                          ? 'border-red-300/90 shadow-md shadow-red-900/5 ring-1 ring-red-500/10'
                          : 'border-zinc-200/90 shadow-2xs hover:border-red-200'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                      >
                        <span className="text-sm font-bold text-zinc-900">
                          {item.q}
                        </span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            isOpen ? 'bg-red-50 text-red-600' : 'bg-zinc-100 text-zinc-500'
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-zinc-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-zinc-600">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Latest Moving Guides (Spotlight Cards from DB `blog_tbl`) */}
            <div className="lg:col-span-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <ShinySectionBadge
                    icon={<BookOpen className="h-3.5 w-3.5 text-red-600" />}
                    text="Moving Tips & Guides"
                  />
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900">
                    Latest From Our Blog
                  </h2>
                </div>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1 text-sm font-bold text-red-600 hover:text-red-700 shrink-0"
                >
                  <span>All {BLOG_POSTS.length} Articles</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-6 space-y-4">
                {featuredBlogs.map((post) => (
                  <Link key={post.id} to={`/${post.slug}`} className="block">
                    <SpotlightCard className="p-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="overflow-hidden rounded-xl bg-zinc-100 sm:w-36 shrink-0">
                          <img
                            src={post.image}
                            alt={post.imageAlt}
                            className="h-36 sm:h-28 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 text-[11px] font-semibold text-zinc-500">
                              <span className="rounded-md bg-red-50 px-2 py-0.5 text-red-700 font-bold">
                                {post.category}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3 w-3 text-red-500" />
                                {post.date}
                              </span>
                            </div>
                            <h3 className="mt-1.5 line-clamp-2 text-base font-bold text-zinc-900 group-hover:text-red-600 transition-colors">
                              {post.title}
                            </h3>
                            <p className="mt-1 line-clamp-2 text-xs text-zinc-600">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
