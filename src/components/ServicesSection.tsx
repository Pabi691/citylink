import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
} from 'lucide-react';
import { SERVICES_CATALOG, type ServiceDetail } from '../data/siteData';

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
  const [filter, setFilter] = useState<'all' | 'domestic' | 'business' | 'specialist'>('all');

  const filteredServices: ServiceDetail[] = SERVICES_CATALOG.filter((s) => {
    if (filter === 'all') return true;
    if (filter === 'domestic') return ['home', 'furniture', 'single-item', 'man-van'].includes(s.id);
    if (filter === 'business') return ['office', 'commercial', 'storage'].includes(s.id);
    if (filter === 'specialist') return ['piano', 'storage', 'furniture'].includes(s.id);
    return true;
  });

  const tabs = [
    { id: 'all' as const, label: 'All 8 Services' },
    { id: 'domestic' as const, label: 'Homes & Flats' },
    { id: 'business' as const, label: 'Office & Commercial' },
    { id: 'specialist' as const, label: 'Piano & Storage' },
  ];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-14">
          {/* Heading + Filter Pills */}
          <div className="order-1 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
              <Sparkles className="h-3.5 w-3.5 text-red-600" />
              Professional Packing &amp; Removals
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              Professional Services Ready For{' '}
              <span className="text-red-600">Your Moving Plan</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              Obtain professional packing and removal services in Edinburgh and across the UK with experienced, uniformed removalists and modern tail-lift vehicles.
            </p>

            {/* Filter Pills */}
            <div className="mt-7 grid w-full grid-cols-2 gap-1.5 rounded-2xl border border-zinc-200 bg-zinc-50 p-1.5 sm:inline-flex sm:w-auto sm:flex-wrap">
              {tabs.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`relative rounded-xl px-3 sm:px-4 py-2.5 sm:py-2 text-center text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="citylinkServiceTab"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-red-600 shadow-sm shadow-red-600/20"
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
            <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-gradient-to-br from-rose-50/70 via-white to-zinc-50 p-6 sm:p-6 shadow-xl shadow-zinc-900/5">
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
                </div>
                <img
                  src="/images/pre-serv1.png"
                  alt="Citylink Movers uniformed mover holding branded removal box"
                  className="relative h-52 sm:h-56 lg:h-60 w-auto shrink-0 object-contain drop-shadow-md transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Service Cards Grid: Directly Under Filter Pills on Mobile, Full Row Below on Desktop */}
          <div className="order-2 lg:order-3 lg:col-span-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filteredServices.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl hover:shadow-red-900/5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100 transition-colors group-hover:bg-red-600 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-bold text-zinc-700 group-hover:bg-red-50 group-hover:text-red-700 transition-colors">
                      {service.priceTag}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold tracking-tight text-zinc-900 group-hover:text-red-600 transition-colors">
                    {service.shortName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-zinc-100 pt-3">
                    {service.included.slice(0, 2).map((inc) => (
                      <li
                        key={inc.title}
                        className="flex items-center gap-2 text-xs font-medium text-zinc-600"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span className="truncate">{inc.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center gap-2 pt-2">
                  <Link
                    to={service.slug}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-xs font-bold text-zinc-800 transition-colors hover:border-red-600 hover:bg-red-600 hover:text-white"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {onSelectForQuote && (
                    <button
                      type="button"
                      onClick={() => onSelectForQuote(service.id)}
                      className="rounded-xl bg-red-50 px-3 py-2.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-600 hover:text-white cursor-pointer"
                    >
                      Quote
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
