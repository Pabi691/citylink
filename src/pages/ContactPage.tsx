import React, { useEffect } from 'react';
import { BUSINESS_INFO, findPageRecord } from '../data/siteData';

export function ContactPage() {
  const pageRec = findPageRecord('contact');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title =
      pageRec?.metaTitle || `Contact Citylink Movers | ${BUSINESS_INFO.name}`;
  }, [pageRec]);

  return (
    <div className="bg-gradient-to-b from-rose-50/40 via-white to-white pt-10 pb-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
            Contact Us 24/7
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            Contact Citylink Movers Edinburgh
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600">
            Looking for a hassle-free move? Contact our expert removals team in Edinburgh today for a free fixed estimate and personalised service — whether you need a full quotation or quick moving advice.
          </p>
        </div>
      </div>
    </div>
  );
}
