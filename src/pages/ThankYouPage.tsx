import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Phone, ArrowLeft } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export function ThankYouPage() {
  const location = useLocation();
  const state = (location.state || {}) as { name?: string; service?: string };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `Enquiry Received | ${BUSINESS_INFO.name}`;
  }, []);

  return (
    <div className="bg-zinc-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <div className="rounded-3xl border border-zinc-200 bg-white p-8 sm:p-12 shadow-xl shadow-zinc-900/5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-6 text-3xl font-extrabold text-zinc-900">
            Thank You{state.name ? `, ${state.name}` : ''}!
          </h1>
          <p className="mt-3 text-base text-zinc-600">
            Your moving enquiry{state.service ? ` for ${state.service}` : ''} has been received by our Edinburgh dispatch team. We will get back to you shortly with your fixed-price quote.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Home</span>
            </Link>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-5 py-3 text-sm font-bold text-zinc-900 hover:border-red-300"
            >
              <Phone className="h-4 w-4 text-red-600" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
