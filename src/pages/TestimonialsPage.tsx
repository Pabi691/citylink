import React, { useEffect } from 'react';
import { Star, ExternalLink, Quote } from 'lucide-react';
import { BUSINESS_INFO, TESTIMONIALS, findPageRecord } from '../data/siteData';

export function TestimonialsPage() {
  const pageRec = findPageRecord('testimonial');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title =
      pageRec?.metaTitle || `Client Reviews | ${BUSINESS_INFO.name}`;
  }, [pageRec]);

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
            Verified Customer Feedback
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-zinc-900">
            See Our <span className="text-red-600">Reviews</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-600">
            Genuine Google reviews from homeowners, students, musicians and businesses across Edinburgh and the UK.
          </p>
        </div>

        {/* Google Summary Card */}
        <div className="mt-10 rounded-3xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200 pb-6">
            <div className="flex items-center gap-4">
              <img
                src="/images/googlelogo.png"
                alt="Google Reviews"
                className="h-9 w-auto object-contain"
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-extrabold text-zinc-900">5.0</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={BUSINESS_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700"
              >
                <span>See All Google Reviews</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="relative rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs"
              >
                <Quote className="absolute right-5 top-5 h-7 w-7 text-red-100" />
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-sm font-extrabold text-white">
                    {t.initial}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-zinc-900">{t.author}</p>
                    <div className="flex items-center gap-1 text-amber-400 mt-0.5">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                      ))}
                      <span className="ml-1.5 text-[11px] font-semibold text-zinc-500">
                        {t.service}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                  “{t.quote}”
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
