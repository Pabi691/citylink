import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  ChevronDown,
  ArrowRight,
  MapPin,
  Menu,
  X,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CitylinkLogo, HERO_SERVICES } from '../../citylink_movers_hero_section';
import { BUSINESS_INFO } from '../data/siteData';

interface SiteHeaderProps {
  onSelectService?: (serviceId: string) => void;
  onScrollToQuote?: () => void;
  onOpenWhatsApp?: () => void;
}

export function SiteHeader({
  onSelectService,
  onScrollToQuote,
  onOpenWhatsApp,
}: SiteHeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [pricesMenuOpen, setPricesMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);
  const pricesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesMenuOpen(false);
    setPricesMenuOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesMenuOpen(false);
      }
      if (pricesRef.current && !pricesRef.current.contains(e.target as Node)) {
        setPricesMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const handleGetQuoteClick = () => {
    setMobileMenuOpen(false);
    setPricesMenuOpen(false);
    if (location.pathname === '/' && onScrollToQuote) {
      onScrollToQuote();
    } else {
      navigate('/contact');
    }
  };

  const navLinks = [
    { label: 'About', to: '/about' },
    { label: 'Testimonial', to: '/testimonial' },
    { label: 'Contact', to: '/contact' },
    { label: 'Blog', to: '/blog' },
  ];

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <>
      {/* ====================================================================
          TOP UTILITY BAR (100% Light Theme)
      ==================================================================== */}
      <div className="border-b border-zinc-200/90 bg-zinc-50/95 text-zinc-700">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          {/* Left: UK Dispatch Live Indicator + Edinburgh Address */}
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-semibold text-emerald-700 whitespace-nowrap">
              UK Dispatch Live
            </span>
            <span className="hidden text-zinc-300 sm:inline">•</span>
            <span className="hidden items-center gap-1 text-zinc-600 md:inline-flex truncate">
              <MapPin className="h-3.5 w-3.5 text-red-600 shrink-0" />
              <span className="truncate">{BUSINESS_INFO.shortAddress}</span>
            </span>
            <span className="hidden text-zinc-300 lg:inline">•</span>
            <span className="hidden items-center gap-1 font-medium text-zinc-700 lg:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              £5M Insured
            </span>
          </div>

          {/* Right: Phone, Contact & Socials */}
          <div className="flex items-center gap-4 sm:gap-5 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="flex items-center gap-1.5 font-bold text-zinc-900 transition-colors hover:text-red-600"
            >
              <Phone className="h-3.5 w-3.5 text-red-600" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => (onOpenWhatsApp ? onOpenWhatsApp() : navigate('/contact'))}
              className="hidden items-center gap-1.5 font-medium text-zinc-600 transition-colors hover:text-red-600 sm:flex cursor-pointer"
            >
              <Mail className="h-3.5 w-3.5 text-zinc-400" />
              <span>Contact Us</span>
            </button>

            <div className="hidden h-3.5 w-px bg-zinc-200 md:block" />

            <div className="hidden items-center gap-3 md:flex">
              <a
                href={BUSINESS_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-zinc-500 transition-colors hover:text-red-600"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href={BUSINESS_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Reviews"
                className="text-zinc-500 transition-colors hover:text-red-600"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                </svg>
              </a>
              <a
                href={BUSINESS_INFO.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="text-zinc-500 transition-colors hover:text-red-600"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          MAIN STICKY GLASSMORPHIC HEADER
      ==================================================================== */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <CitylinkLogo onClick={() => navigate('/')} />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            <Link
              to="/"
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                isActive('/')
                  ? 'bg-red-50 text-red-600'
                  : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
            >
              Home
            </Link>

            {/* Our Services Mega-Dropdown */}
            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={() => setServicesMenuOpen(true)}
              onMouseLeave={() => setServicesMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesMenuOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  servicesMenuOpen
                    ? 'bg-red-50 text-red-600'
                    : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                <span>Our Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesMenuOpen ? 'rotate-180 text-red-600' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute left-1/2 top-full z-50 mt-2 w-[620px] -translate-x-1/2 rounded-2xl border border-zinc-200/90 bg-white/98 p-4 shadow-2xl shadow-zinc-900/10 backdrop-blur-xl"
                  >
                    <div className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-2.5 px-2">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-red-600">
                          Edinburgh &amp; UK Removal Services
                        </p>
                        <p className="text-xs text-zinc-500">
                          Explore dedicated service pages or pre-fill your quote
                        </p>
                      </div>
                      <span className="rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700">
                        8 Specialist Services
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {HERO_SERVICES.map((service) => {
                        const Icon = service.icon;
                        return (
                          <Link
                            key={service.id}
                            to={service.slug}
                            onClick={() => {
                              setServicesMenuOpen(false);
                              onSelectService?.(service.id);
                            }}
                            className="group flex items-start gap-3 rounded-xl p-2.5 text-left transition-all hover:bg-red-50/60"
                          >
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-700 transition-colors group-hover:bg-red-600 group-hover:text-white">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-zinc-900 group-hover:text-red-600 transition-colors">
                                {service.name}
                              </p>
                              <p className="mt-0.5 line-clamp-1 text-xs text-zinc-500">
                                {service.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Prices Mega-Dropdown (Using Legacy price.png & counter.png) */}
            <div
              ref={pricesRef}
              className="relative"
              onMouseEnter={() => setPricesMenuOpen(true)}
              onMouseLeave={() => setPricesMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setPricesMenuOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  pricesMenuOpen
                    ? 'bg-red-50 text-red-600'
                    : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                <span>Prices</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    pricesMenuOpen ? 'rotate-180 text-red-600' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {pricesMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute left-1/2 top-full z-50 mt-2 w-[560px] -translate-x-1/2 rounded-2xl border border-zinc-200/90 bg-white/98 p-5 shadow-2xl shadow-zinc-900/10 backdrop-blur-xl"
                  >
                    <div className="grid grid-cols-12 items-center gap-5">
                      <div className="col-span-5">
                        <img
                          src="/images/price.png"
                          alt="Citylink Movers intercity pricing timeline"
                          className="w-full rounded-xl object-contain bg-zinc-50 p-2 border border-zinc-100"
                        />
                      </div>
                      <div className="col-span-7 space-y-3">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-red-600">
                          <Sparkles className="h-3.5 w-3.5" />
                          Smart Route Pricing
                        </span>
                        <h4 className="text-sm font-bold leading-snug text-zinc-900">
                          We make the most of existing journeys and empty space, so you never pay for a full journey.
                        </h4>
                        <p className="text-xs text-zinc-600">
                          Transparent local Edinburgh rates from £44/hr and fixed UK intercity quotes.
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleGetQuoteClick}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-red-700 cursor-pointer"
                          >
                            <span>Get Instant Price</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                          <a
                            href={BUSINESS_INFO.bookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-700 hover:border-red-300 hover:text-red-600"
                          >
                            Booking Portal
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive(item.to)
                    ? 'bg-red-50 text-red-600'
                    : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleGetQuoteClick}
              className="hidden items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-red-600/20 transition-all hover:bg-red-700 sm:inline-flex cursor-pointer"
            >
              <span>Get a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-zinc-200 bg-white lg:hidden"
            >
              <div className="space-y-1 px-4 py-4">
                <Link
                  to="/"
                  className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
                >
                  Home
                </Link>

                <div>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
                  >
                    <span>Our Services</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileServicesOpen ? 'rotate-180 text-red-600' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-3"
                      >
                        <div className="grid grid-cols-1 gap-1 py-1">
                          {HERO_SERVICES.map((service) => {
                            const Icon = service.icon;
                            return (
                              <Link
                                key={service.id}
                                to={service.slug}
                                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-zinc-700 hover:bg-red-50 hover:text-red-600"
                              >
                                <Icon className="h-4 w-4 text-red-600" />
                                <span>{service.name}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {navLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="pt-3 border-t border-zinc-100 flex flex-col gap-2">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
