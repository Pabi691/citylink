import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export type LegalDocType = 'privacy' | 'cookie' | 'terms' | 'cancellation';

export function LegalPage({ type }: { type: LegalDocType }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [type]);

  const titles: Record<LegalDocType, string> = {
    privacy: 'Privacy Policy',
    cookie: 'Cookie Policy',
    terms: 'Terms & Conditions',
    cancellation: 'Cancellation Policy',
  };

  useEffect(() => {
    document.title = `${titles[type]} | ${BUSINESS_INFO.name}`;
  }, [type]);

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600">
            <ShieldCheck className="h-4 w-4" />
            <span>Citylink Movers Legal</span>
          </div>
          <h1 className="mt-2 text-3xl font-extrabold text-zinc-900">
            {titles[type]}
          </h1>
          <p className="mt-2 text-xs text-zinc-500">
            Registered Office: {BUSINESS_INFO.address} · Company No. {BUSINESS_INFO.companyReg}
          </p>

          <div className="mt-8 space-y-6 text-sm sm:text-base leading-relaxed text-zinc-600">
            {type === 'cookie' && (
              <>
                <p>
                  <strong>Effective Date: 05/03/2024.</strong> This Cookie Policy explains how Citylink Movers (“we”, “us”, or “our”) uses cookies and similar technologies when you visit citylinkmovers.co.uk.
                </p>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">What are Cookies?</h2>
                  <p className="mt-2">
                    Cookies are small text files stored in your browser so our website can remember your preferences and improve performance.
                  </p>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">How We Use Cookies</h2>
                  <ul className="mt-2 list-disc pl-5 space-y-1.5">
                    <li><strong>Essential Cookies:</strong> Required for core website navigation and quote form security.</li>
                    <li><strong>Analytical/Performance Cookies:</strong> Help us understand visitor traffic and improve service pages.</li>
                    <li><strong>Functionality Cookies:</strong> Remember your chosen preferences during your session.</li>
                  </ul>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">Your Choices</h2>
                  <p className="mt-2">
                    You can modify your browser settings at any time to block or clear cookies.
                  </p>
                </div>
              </>
            )}

            {type === 'privacy' && (
              <>
                <p>
                  This Privacy Policy has been prepared in accordance with the UK Data Protection Act 2018 and UK GDPR to explain how Citylink Movers collects, uses and protects your personal information when you request a removal quote or book a move.
                </p>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">What Data We Collect</h2>
                  <ul className="mt-2 list-disc pl-5 space-y-1.5">
                    <li><strong>Identity &amp; Contact Data:</strong> Name, pickup/drop-off addresses, email address and phone numbers.</li>
                    <li><strong>Transaction &amp; Booking Data:</strong> Service details, move dates, inventory notes and payment confirmations.</li>
                    <li><strong>Technical Data:</strong> Browser type, IP address and basic site analytics.</li>
                  </ul>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">How We Use &amp; Protect Your Data</h2>
                  <p className="mt-2">
                    We use your details solely to calculate quotes, coordinate your removal crew, fulfil our contract with you, and meet UK legal obligations. We never sell your personal data to third parties.
                  </p>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">Your Rights</h2>
                  <p className="mt-2">
                    You have the right to request access, correction, or deletion of your personal data at any time by calling {BUSINESS_INFO.phoneDisplay} or emailing {BUSINESS_INFO.email}.
                  </p>
                </div>
              </>
            )}

            {type === 'terms' && (
              <>
                <p>
                  These Terms &amp; Conditions govern your use of the Citylink Movers website and our residential, commercial, furniture, piano, storage and man-with-a-van removal services.
                </p>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">1. Company Details</h2>
                  <p className="mt-2">
                    Citylink Movers (Company Number {BUSINESS_INFO.companyReg}) operates from {BUSINESS_INFO.address}. For any clarification regarding which business terms apply to your booking, call our office on {BUSINESS_INFO.phoneDisplay}.
                  </p>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">2. Quotes, Access &amp; Insurance</h2>
                  <p className="mt-2">
                    Written fixed-price quotes are based on the inventory, floor levels, parking access and postcodes provided at enquiry stage. All moves include Goods-in-Transit and £5m Public Liability cover subject to standard packaging and access conditions.
                  </p>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">3. Customer Responsibilities</h2>
                  <p className="mt-2">
                    Please notify us in advance of narrow stair turns, parking permit requirements, or specialist items (such as upright/grand pianos) so we assign the appropriate vehicle and crew.
                  </p>
                </div>
              </>
            )}

            {type === 'cancellation' && (
              <>
                <p>
                  We understand that property completion dates and moving schedules in Scotland and across the UK can shift unexpectedly.
                </p>
                <div>
                  <h2 className="text-lg font-bold text-zinc-900">Rescheduling &amp; Cancellations</h2>
                  <ul className="mt-2 list-disc pl-5 space-y-1.5">
                    <li><strong>More than 48 hours notice:</strong> Free date rescheduling or full cancellation without penalty.</li>
                    <li><strong>Within 24–48 hours:</strong> Please contact our dispatch line on {BUSINESS_INFO.phoneDisplay} immediately so we can reallocate your crew and van window.</li>
                    <li><strong>Completion Date Delays:</strong> If your keys are delayed on move day, we offer flexible waiting or short-term secure storage options.</li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
