import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  X,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES_CATALOG } from '../data/siteData';
import {
  SpotlightCard,
  BorderBeamCard,
  ShinySectionBadge,
} from './MagicPrimitives';

interface ContactAndFooterProps {
  hideContactForm?: boolean;
  whatsappOpen: boolean;
  setWhatsappOpen: (v: boolean | ((prev: boolean) => boolean)) => void;
  whatsappMessage: string;
  setWhatsappMessage: (msg: string) => void;
}

export function ContactAndFooter({
  hideContactForm = false,
  whatsappOpen,
  setWhatsappOpen,
  whatsappMessage,
  setWhatsappMessage,
}: ContactAndFooterProps) {
  const navigate = useNavigate();
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    pickupLocation: '',
    dropLocation: '',
    pickupDate: '',
    dropDate: '',
    service: '',
    notes: '',
    gdpr: true,
  });
  const [whatsappSent, setWhatsappSent] = useState(false);

  const todayMin = new Date().toISOString().split('T')[0];

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/thank-you', {
      state: {
        name: formState.name,
        service: formState.service || 'Removals Enquiry',
      },
    });
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setWhatsappSent(true);
    window.open(
      `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(whatsappMessage)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setTimeout(() => setWhatsappSent(false), 3500);
  };

  return (
    <>
      {!hideContactForm && (
        <section
          id="contact"
          className="relative border-t border-zinc-200/80 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Left Info Column */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <ShinySectionBadge text="24/7 Moving Support" />
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
                    Ready to Move?{' '}
                    <span className="bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent">
                      Request Your Free Quote
                    </span>
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-600">
                    Fill in your moving details or call our Edinburgh dispatch desk directly for a clear, fixed-price quotation with zero obligation.
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href={BUSINESS_INFO.mapsShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <SpotlightCard className="bg-zinc-50/70 p-4">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                            Visit Our Office
                          </p>
                          <p className="mt-0.5 text-sm font-bold text-zinc-900">
                            {BUSINESS_INFO.address}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </a>

                  <a href={BUSINESS_INFO.phoneHref} className="block">
                    <SpotlightCard className="bg-zinc-50/70 p-4">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100">
                          <Phone className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                            Call Us On
                          </p>
                          <p className="mt-0.5 text-base font-extrabold text-zinc-900">
                            {BUSINESS_INFO.phoneDisplay}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </a>

                  <SpotlightCard className="bg-zinc-50/70 p-4">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          Opening Hours
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-zinc-900">
                          {BUSINESS_INFO.hours}
                        </p>
                        <p className="text-xs text-zinc-500">
                          24-hour scheduled intercity removals across the UK
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>

                {/* Delivery photo card using previous delivery-man-1.jpg */}
                <SpotlightCard className="p-2">
                  <img
                    src="/images/delivery-man-1.jpg"
                    alt="Citylink Movers friendly team delivering moving boxes"
                    className="h-44 w-full rounded-xl object-cover"
                  />
                </SpotlightCard>
              </div>

              {/* Right Interactive Booking / Enquiry Form inside Magic UI BorderBeam */}
              <div className="lg:col-span-7">
                <BorderBeamCard innerClassName="p-6 sm:p-8">
                  <div className="mb-6 flex items-center justify-between gap-2 border-b border-zinc-100 pb-4">
                    <div>
                      <h3 className="text-xl font-extrabold text-zinc-900">
                        Leave Your Moving Details
                      </h3>
                      <p className="text-xs text-zinc-500">
                        Fast reply from our Edinburgh dispatch team
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Free Quote
                    </span>
                  </div>

                  <form onSubmit={handleSubmitContact} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-zinc-600">
                          Your Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          placeholder="Full name"
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-zinc-600">
                          Your Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                          placeholder="e.g. 07915 177785"
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold text-zinc-600">
                          Your Email *
                        </label>
                        <input
                          required
                          type="email"
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-zinc-600">
                          Select Service *
                        </label>
                        <select
                          required
                          value={formState.service}
                          onChange={(e) =>
                            setFormState({ ...formState, service: e.target.value })
                          }
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                        >
                          <option value="">Choose a removal service</option>
                          {SERVICES_CATALOG.map((s) => (
                            <option key={s.id} value={s.name}>
                              {s.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold text-zinc-600">
                          Pickup Location *
                        </label>
                        <input
                          required
                          type="text"
                          value={formState.pickupLocation}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              pickupLocation: e.target.value,
                            })
                          }
                          placeholder="Postcode or address"
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-zinc-600">
                          Drop-off Location *
                        </label>
                        <input
                          required
                          type="text"
                          value={formState.dropLocation}
                          onChange={(e) =>
                            setFormState({
                              ...formState,
                              dropLocation: e.target.value,
                            })
                          }
                          placeholder="Postcode or address"
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-semibold text-zinc-600">
                          Preferred Pickup Date
                        </label>
                        <input
                          type="date"
                          min={todayMin}
                          value={formState.pickupDate}
                          onChange={(e) =>
                            setFormState({ ...formState, pickupDate: e.target.value })
                          }
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-zinc-600">
                          Preferred Drop-off Date
                        </label>
                        <input
                          type="date"
                          min={todayMin}
                          value={formState.dropDate}
                          onChange={(e) =>
                            setFormState({ ...formState, dropDate: e.target.value })
                          }
                          className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-zinc-600">
                        Additional Information (Floor levels, stairs, piano or special items)
                      </label>
                      <textarea
                        rows={3}
                        value={formState.notes}
                        onChange={(e) =>
                          setFormState({ ...formState, notes: e.target.value })
                        }
                        placeholder="Tell us about property size, stair access, or parking..."
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 text-sm text-zinc-900 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-zinc-600 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={formState.gdpr}
                        onChange={(e) =>
                          setFormState({ ...formState, gdpr: e.target.checked })
                        }
                        className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-red-600 focus:ring-red-500"
                      />
                      <span>
                        I consent to Citylink Movers storing my submitted enquiry details in line with our{' '}
                        <Link to="/privacy-policy" className="text-red-600 underline font-semibold">
                          Privacy Policy
                        </Link>{' '}
                        so the team can respond with a quotation.
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/20 transition-all hover:shadow-red-600/35 cursor-pointer"
                    >
                      <div className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer-sweep bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                      <span className="relative">Submit Moving Enquiry</span>
                      <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </form>
                </BorderBeamCard>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          PURE LIGHT-THEME FOOTER (NO DARK BACKGROUND)
      ==================================================================== */}
      <footer className="border-t border-zinc-200 bg-zinc-50 text-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" className="inline-block">
                <img
                  src="/images/navlogo.png"
                  alt="Citylink Movers Edinburgh"
                  className="h-11 w-auto object-contain"
                />
              </Link>
              <p className="text-sm leading-relaxed text-zinc-600">
                As Edinburgh’s trusted removal company, Citylink Movers offers comprehensive local and UK intercity moving services. Our skilled, insured crew delivers stress-free relocations at transparent fixed prices.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={BUSINESS_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-red-300 hover:text-red-600"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
                <a
                  href={BUSINESS_INFO.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-red-300 hover:text-red-600"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href={BUSINESS_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-red-300 hover:text-red-600"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600 transition-colors hover:bg-emerald-600 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Our Services */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900">
                Our Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICES_CATALOG.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={service.slug}
                      className="text-zinc-600 transition-colors hover:text-red-600 font-medium"
                    >
                      {service.shortName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Area We Cover */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900">
                Areas We Cover
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/leith"
                    className="text-zinc-600 transition-colors hover:text-red-600 font-medium"
                  >
                    Leith
                  </Link>
                </li>
                <li>
                  <Link
                    to="/stockbridge"
                    className="text-zinc-600 transition-colors hover:text-red-600 font-medium"
                  >
                    Stockbridge
                  </Link>
                </li>
                <li>
                  <Link
                    to="/fountainbridge"
                    className="text-zinc-600 transition-colors hover:text-red-600 font-medium"
                  >
                    Fountainbridge
                  </Link>
                </li>
                <li>
                  <Link
                    to="/morningside"
                    className="text-zinc-600 transition-colors hover:text-red-600 font-medium"
                  >
                    Morningside
                  </Link>
                </li>
                <li>
                  <Link
                    to="/blog"
                    className="text-zinc-600 transition-colors hover:text-red-600 font-medium"
                  >
                    Moving Guides Blog
                  </Link>
                </li>
              </ul>
            </div>

            {/* Our Policies & Direct Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900">
                Our Policies &amp; Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/term-and-conditions"
                    className="text-zinc-600 transition-colors hover:text-red-600 font-medium"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy-policy"
                    className="text-zinc-600 transition-colors hover:text-red-600 font-medium"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cookie-policy"
                    className="text-zinc-600 transition-colors hover:text-red-600 font-medium"
                  >
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cancellation-policy"
                    className="text-zinc-600 transition-colors hover:text-red-600 font-medium"
                  >
                    Cancellation Policy
                  </Link>
                </li>
              </ul>
              <div className="mt-5 rounded-2xl border border-zinc-200 bg-white p-3.5 text-xs space-y-1.5">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center gap-2 font-bold text-zinc-900 hover:text-red-600"
                >
                  <Phone className="h-3.5 w-3.5 text-red-600" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="flex items-center gap-2 text-zinc-600 hover:text-red-600"
                >
                  <Mail className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Light Bottom Copyright Strip */}
        <div className="border-t border-zinc-200 bg-white py-4">
          <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-2 px-4 text-xs text-zinc-600 sm:px-6 lg:px-8">
            <p>
              © {new Date().getFullYear()} All Rights Reserved —{' '}
              <Link to="/" className="font-bold text-red-600 hover:underline">
                CITYLINK MOVERS
              </Link>{' '}
              (Company Reg. {BUSINESS_INFO.companyReg})
            </p>
            <p>Edinburgh &amp; UK Intercity Removals · 60 Clovenstone Park, EH14 3EY</p>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          FLOATING WHATSAPP QUICK-CHAT WIDGET (BOTTOM-RIGHT)
      ==================================================================== */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
        <AnimatePresence>
          {whatsappOpen && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 340, damping: 26 }}
              className="mb-3 w-80 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-900/15"
            >
              <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                    <MessageCircle className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight">
                      Citylink Dispatch
                    </p>
                    <p className="text-[11px] text-emerald-100">
                      Typically replies in 2 mins
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setWhatsappOpen(false)}
                  aria-label="Close WhatsApp chat"
                  className="rounded-lg p-1 text-emerald-100 hover:bg-white/15 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSendWhatsApp} className="p-4 space-y-3">
                <div className="rounded-xl bg-zinc-50 p-3 text-xs text-zinc-600 border border-zinc-100">
                  Hi! Need a fast fixed quote? Send us a WhatsApp message below or call{' '}
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-bold text-red-600 underline"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  .
                </div>

                <textarea
                  rows={3}
                  value={whatsappMessage}
                  onChange={(e) => setWhatsappMessage(e.target.value)}
                  className="w-full resize-none rounded-xl border border-zinc-200 bg-white p-2.5 text-xs text-zinc-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />

                {whatsappSent ? (
                  <div className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 py-2.5 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Opening WhatsApp Chat...</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-emerald-700 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Start WhatsApp Chat</span>
                    </button>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      aria-label="Call Citylink Movers"
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-red-50 hover:text-red-600"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setWhatsappOpen((prev) => !prev)}
          aria-label="Open WhatsApp Quick Chat"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-600/30 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-30" />
          {whatsappOpen ? (
            <X className="relative h-6 w-6" />
          ) : (
            <MessageCircle className="relative h-6 w-6" />
          )}
        </button>
      </div>
    </>
  );
}
