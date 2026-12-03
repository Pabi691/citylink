import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star,
  ShieldCheck,
  MessageCircle,
  Phone,
  ArrowRight,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES_CATALOG,
  type ServiceDetail,
  findPageRecord,
} from '../data/siteData';

interface ServicePageProps {
  service: ServiceDetail;
  onOpenWhatsApp: (prefill?: string) => void;
}

export function ServicePage({ service, onOpenWhatsApp }: ServicePageProps) {
  const pageRec = findPageRecord(service.slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = pageRec?.metaTitle || `${service.name} | ${BUSINESS_INFO.name}`;
  }, [service.slug, pageRec, service.name]);

  const otherServices = SERVICES_CATALOG.filter((s) => s.id !== service.id).slice(0, 4);

  return (
    <div className="bg-white text-zinc-900">
      {/* Light Hero Banner */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 bg-gradient-to-b from-rose-50/40 via-white to-white py-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid opacity-50"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-500 mb-4">
            <Link to="/" className="hover:text-red-600">
              Home
            </Link>
            <span>/</span>
            <span className="text-red-600">{service.shortName}</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
                {service.priceTag} · Fixed Quotes Available
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
                {service.name} in{' '}
                <span className="text-red-600">Edinburgh &amp; UK</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-600">
                {service.tagline}
              </p>

              <div className="mt-5 space-y-3 text-sm sm:text-base leading-relaxed text-zinc-600">
                {service.longIntro.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Trust Badges Row */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-2xs">
                  <div className="flex items-center gap-1 text-amber-500 font-extrabold text-sm">
                    <Star className="h-4 w-4 fill-amber-400" />
                    <span>5.0 on Google</span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-500">60+ verified reviews</p>
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-emerald-700 font-extrabold text-sm">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Fully Insured</span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    Goods-in-Transit &amp; £5m Liability
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenWhatsApp(
                      `Hi Citylink Movers, I'd like a fixed quote for ${service.name}.`
                    )
                  }
                  className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-left transition-colors hover:bg-emerald-100 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 text-emerald-700 font-extrabold text-sm">
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Quote</span>
                  </div>
                  <p className="mt-0.5 text-xs text-emerald-800">
                    {BUSINESS_INFO.phoneDisplay} · Reply in mins
                  </p>
                </button>
              </div>
            </div>

            {/* Right: Service Image Card (Previous image service2.png + service image) */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-3 shadow-xl shadow-zinc-900/8">
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-72 sm:h-84 w-full rounded-2xl object-cover bg-zinc-50"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-zinc-50 px-4 py-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                      Recommended Vehicle
                    </p>
                    <p className="text-sm font-extrabold text-zinc-900">
                      {service.vehicle}
                    </p>
                  </div>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-700"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is X + Highlight Stat */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-zinc-200/90 bg-zinc-50/70 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
                {service.whatIsTitle}
              </h2>
              <div className="mt-3 space-y-3 text-sm sm:text-base leading-relaxed text-zinc-600">
                {service.whatIsBody.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-red-200 bg-gradient-to-br from-red-600 to-rose-600 p-6 text-center text-white shadow-lg shadow-red-600/20">
                <p className="text-3xl sm:text-4xl font-extrabold">
                  {service.highlightStat.value}
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-red-100">
                  {service.highlightStat.label}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (4 Steps) */}
      <section className="py-14 bg-zinc-50/60 border-y border-zinc-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              Simple Process
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-zinc-900">
              How Our {service.shortName} Work
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((st, idx) => (
              <motion.div
                key={st.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-2xs"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-600 text-xs font-extrabold text-white">
                  {st.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-zinc-900">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {st.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included + Pricing Table */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
                What’s Included In Your Quote
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Transparent service with zero unexpected add-ons on move day.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.included.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      <h3 className="text-sm font-bold text-zinc-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-red-200/90 bg-gradient-to-b from-rose-50/40 via-white to-white p-6 shadow-lg shadow-red-900/5">
                <h2 className="text-xl font-extrabold text-zinc-900">
                  Typical Edinburgh Pricing
                </h2>
                <p className="mt-1.5 text-xs text-zinc-600">{service.pricingNote}</p>

                <div className="mt-5 divide-y divide-zinc-200/80 rounded-2xl border border-zinc-200 bg-white">
                  {service.pricingRows.map((row) => (
                    <div
                      key={row.item}
                      className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm"
                    >
                      <span className="font-medium text-zinc-700">{row.item}</span>
                      <span className="shrink-0 font-extrabold text-red-600">
                        {row.price}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <Link
                    to="/contact"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 py-3 text-xs font-bold text-white hover:bg-red-700"
                  >
                    <span>Book Free Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenWhatsApp(
                        `Hi Citylink Movers, please send me a quote for ${service.name}.`
                      )
                    }
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Us</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Edinburgh-Specific Considerations */}
          <div className="mt-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
              Edinburgh-Specific Moving Considerations
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {service.considerations.map((c) => (
                <div
                  key={c.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs"
                >
                  <MapPin className="h-4 w-4 text-red-600" />
                  <h3 className="mt-3 text-base font-bold text-zinc-900">{c.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    {c.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Other Services Links */}
          <div className="mt-16 border-t border-zinc-200 pt-10">
            <h3 className="text-lg font-extrabold text-zinc-900">
              Explore Other Removal Services
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {otherServices.map((other) => (
                <Link
                  key={other.id}
                  to={other.slug}
                  className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 px-4 py-3 text-sm font-bold text-zinc-800 transition-colors hover:border-red-300 hover:bg-white hover:text-red-600"
                >
                  <span>{other.shortName}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
