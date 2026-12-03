import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  CheckCircle2,
  ArrowRight,
  Phone,
  Lightbulb,
} from 'lucide-react';
import {
  AREAS_COVERED,
  BUSINESS_INFO,
  SERVICES_CATALOG,
  type AreaDetail,
} from '../data/siteData';

export function AreaPage({ area }: { area: AreaDetail }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `${area.headline} | ${BUSINESS_INFO.name}`;
  }, [area.headline]);

  const otherAreas = AREAS_COVERED.filter((a) => a.slug !== area.slug);

  return (
    <div className="bg-white text-zinc-900">
      {/* Light Area Hero */}
      <section className="relative border-b border-zinc-200/80 bg-gradient-to-b from-rose-50/40 via-white to-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-500 mb-4">
            <Link to="/" className="hover:text-red-600">
              Home
            </Link>
            <span>/</span>
            <span className="text-red-600">{area.name}</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
                <MapPin className="h-3.5 w-3.5" />
                {area.postcodes}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
                {area.headline}
              </h1>
              <p className="mt-3 text-lg font-medium text-zinc-700">
                {area.subheadline}
              </p>
              <div className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-zinc-600">
                {area.intro.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {['Fully Insured', 'Free Quotes', 'No Hidden Fees', 'Intercity Specialists'].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {badge}
                    </span>
                  )
                )}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-red-700"
                >
                  <span>Get a Free Quote in {area.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-bold text-zinc-900 hover:border-red-300 hover:text-red-600"
                >
                  <Phone className="h-4 w-4 text-red-600" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white p-3 shadow-xl shadow-zinc-900/5">
                <img
                  src={area.image}
                  alt={area.headline}
                  className="h-72 sm:h-80 w-full rounded-2xl object-cover"
                />
                <div className="mt-3 rounded-2xl bg-zinc-50 p-4 border border-zinc-100">
                  <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                    Local Access Knowledge
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                    {area.localChallenges}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Area Sections */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {area.sections.map((sec) => (
              <div
                key={sec.title}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-6"
              >
                <div>
                  <h2 className="text-xl font-extrabold text-zinc-900">
                    {sec.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {sec.body}
                  </p>
                </div>
                <div className="mt-5 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs font-medium text-amber-900">
                  <Lightbulb className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
                  <span>{sec.tip}</span>
                </div>
              </div>
            ))}
          </div>

          {/* All 8 Services Available Here */}
          <div className="mt-16">
            <h2 className="text-2xl font-extrabold text-zinc-900">
              Our Removal Services in {area.name}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES_CATALOG.map((svc) => (
                <Link
                  key={svc.id}
                  to={svc.slug}
                  className="group rounded-2xl border border-zinc-200 bg-white p-5 transition-all hover:border-red-200 hover:shadow-lg hover:shadow-red-900/5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-zinc-900 group-hover:text-red-600">
                      {svc.shortName}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:text-red-600" />
                  </div>
                  <p className="mt-2 text-xs text-zinc-600 line-clamp-2">
                    {svc.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Other Edinburgh Areas */}
          <div className="mt-14 border-t border-zinc-200 pt-10">
            <h3 className="text-base font-extrabold text-zinc-900">
              Other Edinburgh Neighbourhoods We Cover
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {otherAreas.map((oa) => (
                <Link
                  key={oa.slug}
                  to={oa.slug}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-bold text-zinc-800 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                >
                  <MapPin className="h-3.5 w-3.5 text-red-600" />
                  <span>Removals in {oa.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
