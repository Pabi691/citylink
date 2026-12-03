import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Sofa,
  Building2,
  Music,
  Warehouse,
  Briefcase,
  Package,
  Truck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { TiltCard3D } from '../../citylink_movers_hero_section';
import { SERVICES_CATALOG, type ServiceDetail } from '../data/siteData';
import {
  SpotlightCard,
  BorderBeamCard,
  ShinySectionBadge,
} from './MagicPrimitives';

const ICON_MAP = {
  Home,
  Sofa,
  Building2,
  Music,
  Warehouse,
  Briefcase,
  Package,
  Truck,
};

interface ServicesSectionProps {
  onSelectForQuote?: (serviceId: string) => void;
}

export function ServicesSection({ onSelectForQuote }: ServicesSectionProps) {
  const [filter, setFilter] = useState<'domestic' | 'business' | 'specialist'>('domestic');

  const filteredServices: ServiceDetail[] = SERVICES_CATALOG.filter((s) => {
    if (filter === 'domestic') return ['home', 'furniture', 'single-item', 'man-van'].includes(s.id);
    if (filter === 'business') return ['office', 'commercial', 'storage'].includes(s.id);
    if (filter === 'specialist') return ['piano', 'storage', 'furniture'].includes(s.id);
    return true;
  });

  const tabs = [
    { id: 'domestic' as const, label: 'Homes & Flats' },
    { id: 'business' as const, label: 'Office & Commercial' },
    { id: 'specialist' as const, label: 'Piano & Storage' },
  ];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-white via-zinc-50/40 to-white py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_15%,#000_45%,transparent_100%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-14">
          {/* Heading + Filter Pills */}
          <div className="order-1 lg:col-span-7">
            <ShinySectionBadge
              icon={<Sparkles className="h-3.5 w-3.5 text-red-600" />}
              text="Professional Packing & Removals"
            />
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              Professional Services Ready For{' '}
              <span className="bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent">
                Your Moving Plan
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Obtain professional packing and removal services in Edinburgh and across the UK with experienced, uniformed removalists and modern tail-lift vehicles.
            </p>

            {/* Filter Pills (Categories Only) */}
            <div className="mt-7 flex w-full flex-wrap gap-1.5 rounded-2xl border border-zinc-200/90 bg-white/95 p-1.5 shadow-sm backdrop-blur-sm sm:inline-flex sm:w-auto">
              {tabs.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`relative flex-1 sm:flex-initial rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-2 text-center text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="citylinkServiceTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 shadow-sm shadow-red-600/25"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Uniformed Mover Card: Top-Right on Desktop, Cleanly Below Service Grid on Mobile */}
          <div className="order-3 lg:order-2 lg:col-span-5">
            <TiltCard3D>
              <BorderBeamCard innerClassName="bg-gradient-to-br from-rose-50/70 via-white to-zinc-50 p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-dot-grid-soft opacity-50"
                />
                <div className="relative flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
                  <div className="space-y-2.5 sm:max-w-[215px]">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-700 shadow-sm ring-1 ring-emerald-200">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>Fully Insured</span>
                    </span>
                    <p className="text-base sm:text-sm font-extrabold text-zinc-900 leading-snug">
                      Uniformed Edinburgh &amp; UK Intercity Crew
                    </p>
                    <p className="text-sm sm:text-xs leading-relaxed text-zinc-600">
                      Blankets, straps, wardrobe boxes &amp; dismantle-reassemble as standard.
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-red-600">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Same-Day Dispatch Ready</span>
                    </div>
                  </div>
                  <img
                    src="/images/pre-serv1.png"
                    alt="Citylink Movers uniformed mover holding branded removal box"
                    className="relative h-52 sm:h-56 lg:h-60 w-auto shrink-0 object-contain drop-shadow-md transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </BorderBeamCard>
            </TiltCard3D>
          </div>

          {/* Service Cards Grid: Directly Under Filter Pills on Mobile, Full Row Below on Desktop */}
          <div className="order-2 lg:order-3 lg:col-span-12">
            <AnimatePresence mode="popLayout">
              <div
                className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${
                  filteredServices.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                }`}
              >
                {filteredServices.map((service, idx) => {
                  const Icon = ICON_MAP[service.iconName];
                  return (
                    <motion.div
                      key={service.id}
                      layout
                      initial={{ opacity: 0, y: 18, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, delay: idx * 0.03 }}
                      className="h-full"
                    >
                      <SpotlightCard className="h-full flex flex-col justify-between">
                        {/* Visual Mini-Banner with Previous Image + Floating Price Badge */}
                        <div className="relative h-36 overflow-hidden border-b border-zinc-100 bg-gradient-to-br from-rose-50/50 via-zinc-50 to-white">
                          <img
                            src={service.image}
                            alt={service.name}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/15 to-transparent"
                          />
                          {/* Floating Icon Badge (Bottom-Left) */}
                          <div className="absolute bottom-2.5 left-4 flex h-10 w-10 items-center justify-center rounded-xl border border-red-100 bg-white/95 text-red-600 shadow-md backdrop-blur-sm transition-colors group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600">
                            <Icon className="h-5 w-5" />
                          </div>
                          {/* Floating Price Pill (Top-Right) */}
                          <span className="absolute right-3 top-3 rounded-full border border-zinc-200/90 bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-zinc-900 shadow-sm backdrop-blur-sm group-hover:border-red-200 group-hover:text-red-600 transition-colors">
                            {service.priceTag}
                          </span>
                        </div>

                        {/* Card Body */}
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <h3 className="text-base font-extrabold tracking-tight text-zinc-900 group-hover:text-red-600 transition-colors">
                                {service.shortName}
                              </h3>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 line-clamp-3">
                              {service.summary}
                            </p>

                            <ul className="mt-3.5 space-y-1.5 border-t border-zinc-100 pt-3">
                              {service.included.slice(0, 2).map((inc) => (
                                <li
                                  key={inc.title}
                                  className="flex items-center gap-2 text-[11.5px] font-semibold text-zinc-700"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                                  <span className="truncate">{inc.title}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-5 flex items-center gap-2 pt-1">
                            <Link
                              to={service.slug}
                              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50/90 px-3 py-2.5 text-xs font-bold text-zinc-800 transition-all hover:border-red-300 hover:bg-white hover:text-red-600"
                            >
                              <span>View Details</span>
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                            {onSelectForQuote && (
                              <button
                                type="button"
                                onClick={() => onSelectForQuote(service.id)}
                                className="group/btn relative overflow-hidden rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm shadow-red-600/20 transition-all hover:shadow-red-600/35 cursor-pointer"
                              >
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer-sweep bg-gradient-to-r from-transparent via-white/25 to-transparent"
                                />
                                <span className="relative">Quote</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
