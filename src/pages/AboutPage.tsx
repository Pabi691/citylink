import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO, findPageRecord } from '../data/siteData';

export function AboutPage() {
  const pageRec = findPageRecord('about');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title =
      pageRec?.metaTitle || `About Us | ${BUSINESS_INFO.name}`;
  }, [pageRec]);

  return (
    <div className="bg-white text-zinc-900">
      <section className="relative border-b border-zinc-200/80 bg-gradient-to-b from-rose-50/40 via-white to-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white p-3 shadow-xl shadow-zinc-900/5">
                <img
                  src="/images/ablft1.png"
                  alt="Professional Removal Company in Edinburgh — Citylink Movers Team"
                  className="h-80 sm:h-96 w-full rounded-2xl object-cover"
                />
                <div className="mt-3 rounded-2xl border border-zinc-100 bg-zinc-50 px-4 py-3">
                  <p className="text-xs leading-relaxed text-zinc-600">
                    Clients receive complete satisfaction from start to finish — our crew consists of trained professionals operating to the highest UK moving standards.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
                About Us
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                Edinburgh’s Top House and Commercial Removals Company
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                We are a small family-run business based in Edinburgh, the heart of Scotland. We make all moves easy with our dedication, professionalism, transparent pricing, safe and secure removals, 24/7 support, and modern fleet.
              </p>
              <div className="mt-6 space-y-2.5">
                {[
                  'Locally rooted at 60 Clovenstone Park, Edinburgh EH14 3EY',
                  'Specialists in Edinburgh tenements, UK intercity moves & storage',
                  'Goods-in-Transit & £5m Public Liability insured',
                  'Transparent fixed quotes with zero hidden charges',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm font-semibold text-zinc-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-bold text-zinc-900 hover:border-red-300"
                >
                  <Phone className="h-4 w-4 text-red-600" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-zinc-50/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                Purpose
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-zinc-900">
                Our Mission
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600">
                Our mission is to provide reliable, exceptional, and professional removal services to every client. We believe moving should be a hassle-free process and aim to make that a reality for households and businesses alike — going above and beyond to exceed expectations.
              </p>
            </div>
            <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                Standards
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-zinc-900">
                Our Vision
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600">
                Citylink Movers is known for team unity and complete client satisfaction. Our qualified crew and friendly 24/7 support are dedicated to making your move smooth and memorable.{' '}
                <Link to="/testimonial" className="font-bold text-red-600 underline">
                  Read our verified reviews.
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Edinburgh Office Map */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-zinc-200 shadow-sm">
            <iframe
              title="Citylink Movers Edinburgh Office Map"
              src={BUSINESS_INFO.mapsEmbedUrl}
              className="h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
