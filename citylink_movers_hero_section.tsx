import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Phone,
  ChevronDown,
  ArrowRight,
  ArrowLeftRight,
  ShieldCheck,
  Star,
  Truck,
  Sofa,
  Home,
  Building2,
  Music,
  Warehouse,
  Briefcase,
  Package,
  MapPin,
  CheckCircle2,
  Sparkles,
  Clock,
  Navigation,
  MessageCircle,
  Check,
  ExternalLink,
} from 'lucide-react';
import { BUSINESS_INFO } from './src/data/siteData';

// ============================================================================
// DATA & CONFIGURATION
// ============================================================================

export const HERO_SERVICES = [
  {
    id: 'home',
    name: 'Home / Residential Removals',
    shortName: 'Residential Removals',
    slug: '/residential-removals',
    description: 'Full-service Edinburgh & UK house moves with packing.',
    icon: Home,
    basePrice: 280,
    vehicle: 'Luton Van + 2 Movers',
  },
  {
    id: 'furniture',
    name: 'Furniture Removals',
    shortName: 'Furniture Removals',
    slug: '/furniture-removals',
    description: 'Safe wrapping, disassembly & white-glove delivery.',
    icon: Sofa,
    basePrice: 120,
    vehicle: 'LWB Van + 2 Movers',
  },
  {
    id: 'office',
    name: 'Office Removals',
    shortName: 'Office Removals',
    slug: '/office-removals',
    description: 'Minimal-downtime IT, desk & workspace relocation.',
    icon: Building2,
    basePrice: 450,
    vehicle: '2x Luton Vans + 4 Movers',
  },
  {
    id: 'piano',
    name: 'Piano Removals',
    shortName: 'Piano Removals',
    slug: '/piano-removals',
    description: 'Specialist upright & grand piano hoisting & transit.',
    icon: Music,
    basePrice: 240,
    vehicle: 'Air-Ride Tail-Lift Van + 3 Specialists',
  },
  {
    id: 'storage',
    name: 'Storage',
    shortName: 'Secure Storage',
    slug: '/storage',
    description: '24/7 CCTV climate-controlled Edinburgh storage units.',
    icon: Warehouse,
    basePrice: 95,
    vehicle: 'Collection Van + Secure Vault',
  },
  {
    id: 'commercial',
    name: 'Commercial Removals',
    shortName: 'Commercial Removals',
    slug: '/commercial-removals',
    description: 'Retail, warehouse & intercity B2B logistics.',
    icon: Briefcase,
    basePrice: 520,
    vehicle: '7.5t Box Truck + 4 Crew',
  },
  {
    id: 'single-item',
    name: 'Single Item Removals',
    shortName: 'Single Item Removals',
    slug: '/single-item-removals',
    description: 'Fast door-to-door courier for bulky single items.',
    icon: Package,
    basePrice: 75,
    vehicle: 'MWB Transit Van + 1 Mover',
  },
  {
    id: 'man-van',
    name: 'Man with a Van Service',
    shortName: 'Man with a Van',
    slug: '/man-with-a-van-service',
    description: 'Flexible hourly or fixed-rate local & intercity van.',
    icon: Truck,
    basePrice: 85,
    vehicle: 'Luton Van + 1–2 Movers',
  },
];

const LOAD_SIZES = [
  { id: 'single', label: 'Single Item', multiplier: 0.75, crewNote: '1–2 Movers' },
  { id: '1-2-bed', label: '1–2 Bed', multiplier: 1.0, crewNote: 'Luton Van + 2 Movers' },
  { id: '3-4-bed', label: '3–4 Bed', multiplier: 1.55, crewNote: '2x Luton Vans + 3 Movers' },
  { id: 'office', label: 'Full Office', multiplier: 2.1, crewNote: '7.5t Truck + 4 Crew' },
];

const FLIP_WORDS = ['Home', 'Office', 'Piano', 'Furniture'];

const LIVE_BOOKINGS = [
  {
    id: 1,
    customer: 'Georgia M.',
    service: '3-Bed Home Removal',
    route: 'Edinburgh → London',
    time: '2m ago',
  },
  {
    id: 2,
    customer: 'Duncan C.',
    service: 'Piano Removal',
    route: 'Morningside → Stockbridge',
    time: '5m ago',
  },
  {
    id: 3,
    customer: 'Scott L.',
    service: 'Office Relocation',
    route: 'Leith → Manchester',
    time: '9m ago',
  },
  {
    id: 4,
    customer: 'Gabriella T.',
    service: 'Storage & Van',
    route: 'Fountainbridge → Glasgow',
    time: '14m ago',
  },
];

const UK_CITIES_MARQUEE = [
  'Edinburgh',
  'Leith',
  'Morningside',
  'Stockbridge',
  'Fountainbridge',
  'Glasgow',
  'London',
  'Manchester',
  'Birmingham',
  'Leeds',
  'Bristol',
  'Oxford',
  'Cambridge',
  'Liverpool',
];

const MAP_CITIES = [
  { id: 'edinburgh', name: 'Edinburgh HQ', x: 185, y: 58, hub: true },
  { id: 'leeds', name: 'Leeds', x: 215, y: 142, hub: false },
  { id: 'manchester', name: 'Manchester', x: 180, y: 162, hub: false },
  { id: 'birmingham', name: 'Birmingham', x: 192, y: 218, hub: false },
  { id: 'bristol', name: 'Bristol', x: 158, y: 268, hub: false },
  { id: 'london', name: 'London', x: 242, y: 274, hub: true },
];

const MAP_ROUTES = [
  { id: 'r1', d: 'M 185 58 Q 204 96 215 142', duration: 2.8, delay: 0 },
  { id: 'r2', d: 'M 215 142 Q 198 148 180 162', duration: 2.1, delay: 0.4 },
  { id: 'r3', d: 'M 180 162 Q 182 188 192 218', duration: 2.3, delay: 0.8 },
  { id: 'r4', d: 'M 192 218 Q 212 245 242 274', duration: 2.6, delay: 1.1 },
  { id: 'r5', d: 'M 192 218 Q 170 240 158 268', duration: 2.5, delay: 1.4 },
  { id: 'r6', d: 'M 158 268 Q 198 282 242 274', duration: 2.7, delay: 0.6 },
];

// ============================================================================
// UTILITY / MAGIC UI & ACETERNITY UI PRIMITIVES (100% LIGHT THEME)
// ============================================================================

export function CitylinkLogo({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="/"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className="flex items-center gap-2.5 group focus:outline-none"
    >
      <img
        src="/images/navlogo.png"
        alt="Citylink Movers — We Do Intercity Removals"
        className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </a>
  );
}

export function FlipWords({
  words,
  duration = 2600,
}: {
  words: string[];
  duration?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, duration);
    return () => clearInterval(timer);
  }, [words.length, duration]);

  return (
    <span className="relative inline-flex h-[1.15em] w-auto min-w-[4.2ch] items-center overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: 28, opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -28, opacity: 0, filter: 'blur(6px)' }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          className="inline-block bg-gradient-to-r from-red-600 via-rose-600 to-red-500 bg-clip-text text-transparent pb-1"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function NumberTicker({
  value,
  suffix = '',
  decimals = 0,
  duration = 1600,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId = 0;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(eased * value);
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [value, duration]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.floor(displayValue).toLocaleString();

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function TiltCard3D({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 180, damping: 24 });
  const mouseYSpring = useSpring(y, { stiffness: 180, damping: 24 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['5deg', '-5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-5deg', '5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1200 }} className="w-full flex-1 flex flex-col">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative flex-1 transition-shadow duration-300 ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ============================================================================
// HERO SECTION COMPONENT (PURE LIGHT THEME + PREVIOUS IMAGES + MAGIC/ACETERNITY UI)
// ============================================================================

export interface CitylinkHeroProps {
  selectedServiceId?: string;
  onSelectServiceId?: (id: string) => void;
  onOpenWhatsAppWithText?: (msg: string) => void;
  onNavigatePath?: (path: string) => void;
  quoteCardRef?: React.RefObject<HTMLDivElement | null>;
  quoteHighlight?: boolean;
}

export function CitylinkHero({
  selectedServiceId: controlledServiceId,
  onSelectServiceId,
  onOpenWhatsAppWithText,
  onNavigatePath,
  quoteCardRef: externalQuoteRef,
  quoteHighlight = false,
}: CitylinkHeroProps) {
  const [internalServiceId, setInternalServiceId] = useState('home');
  const selectedServiceId = controlledServiceId ?? internalServiceId;
  const setSelectedServiceId = (id: string) => {
    setInternalServiceId(id);
    onSelectServiceId?.(id);
  };

  const [serviceDropdownOpen, setServiceDropdownOpen] = useState(false);
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [loadSize, setLoadSize] = useState('1-2-bed');
  const [isSwapping, setIsSwapping] = useState(false);
  const [quoteResult, setQuoteResult] = useState<{
    low: number;
    high: number;
    serviceName: string;
    vehicle: string;
    from: string;
    to: string;
    loadLabel: string;
  } | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingFeedIndex, setBookingFeedIndex] = useState(0);

  const internalQuoteRef = useRef<HTMLDivElement>(null);
  const quoteCardRef = externalQuoteRef ?? internalQuoteRef;
  const serviceDropdownRef = useRef<HTMLDivElement>(null);

  const selectedService =
    HERO_SERVICES.find((s) => s.id === selectedServiceId) || HERO_SERVICES[0];
  const selectedLoad =
    LOAD_SIZES.find((l) => l.id === loadSize) || LOAD_SIZES[1];

  useEffect(() => {
    const interval = setInterval(() => {
      setBookingFeedIndex((prev) => (prev + 1) % LIVE_BOOKINGS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        serviceDropdownRef.current &&
        !serviceDropdownRef.current.contains(e.target as Node)
      ) {
        setServiceDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSwapLocations = () => {
    setIsSwapping(true);
    const temp = pickup;
    setPickup(dropoff);
    setDropoff(temp);
    setTimeout(() => setIsSwapping(false), 350);
  };

  const handleCalculateQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingConfirmed(false);

    const routeBonus =
      pickup.trim().length > 2 && dropoff.trim().length > 2 ? 45 : 25;
    const lowEstimate =
      Math.round(
        (selectedService.basePrice * selectedLoad.multiplier + routeBonus) / 5
      ) * 5;
    const highEstimate = Math.round((lowEstimate * 1.18) / 5) * 5;

    setQuoteResult({
      low: lowEstimate,
      high: highEstimate,
      serviceName: selectedService.name,
      vehicle:
        loadSize === 'single'
          ? 'MWB Transit Van + 1 Mover'
          : loadSize === 'office'
          ? '7.5t Box Truck + 4 Movers'
          : selectedService.vehicle,
      from: pickup.trim() || 'Edinburgh EH14',
      to: dropoff.trim() || 'London SW1A',
      loadLabel: selectedLoad.label,
    });
  };

  const handleOpenWhatsAppWithQuote = () => {
    const fromText = pickup.trim() || 'Edinburgh';
    const toText = dropoff.trim() || 'London';
    const msg = `Hi Citylink Movers, I'd like an instant quote for ${selectedService.name} (${selectedLoad.label}) from ${fromText} to ${toText}.`;
    if (onOpenWhatsAppWithText) {
      onOpenWhatsAppWithText(msg);
    } else {
      window.open(
        `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(msg)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  const currentBooking = LIVE_BOOKINGS[bookingFeedIndex];
  const SelectedServiceIcon = selectedService.icon;

  return (
    <>
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-b from-white via-rose-50/20 to-white pt-8 pb-14 sm:pt-12 sm:pb-18 lg:pt-14 lg:pb-22"
      >
        {/* Subtle Architectural Dot-Grid + Soft Radial Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]"
        />
        {/* Soft Crimson & Warm Light Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-red-500/10 via-rose-400/8 to-transparent blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
            {/* ==============================================================
                LEFT COLUMN: HEADLINE + MAGIC UI BORDER BEAM QUOTE CALCULATOR
            ============================================================== */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
              {/* Magic UI Animated Shiny Badge */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex"
              >
                <div className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-red-200/80 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-zinc-800 shadow-sm backdrop-blur-sm">
                  <div className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer-sweep bg-gradient-to-r from-transparent via-red-500/15 to-transparent" />
                  <span className="flex items-center gap-0.5 text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                  </span>
                  <span className="text-zinc-900">5.0★ Google Rated</span>
                  <span className="text-zinc-300">·</span>
                  <span className="text-zinc-600">
                    Edinburgh &amp; UK Intercity Removals
                  </span>
                </div>
              </motion.div>

              {/* Kinetic Flip-Words Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="mt-5 text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.3rem] lg:leading-[1.08]"
              >
                Trusted <FlipWords words={FLIP_WORDS} />{' '}
                <br className="hidden sm:inline" />
                Removals Across the UK.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg"
              >
                Fast, affordable, and fully insured removals from our Edinburgh HQ
                to anywhere in the UK. Lock in a transparent fixed price in under
                60 seconds.
              </motion.p>

              {/* HERO SERVICES QUICK-SELECT GRID (8 Services with Icons) */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="mt-5"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500">
                    Our Removal Services
                  </span>
                  <span className="text-[11px] font-semibold text-red-600">
                    Tap to select for quote
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {HERO_SERVICES.map((service) => {
                    const Icon = service.icon;
                    const active = service.id === selectedServiceId;
                    const compactLabel =
                      service.id === 'home'
                        ? 'Home Removals'
                        : service.id === 'furniture'
                        ? 'Furniture'
                        : service.id === 'office'
                        ? 'Office Moves'
                        : service.id === 'piano'
                        ? 'Piano Moves'
                        : service.id === 'storage'
                        ? 'Self Storage'
                        : service.id === 'commercial'
                        ? 'Commercial'
                        : service.id === 'single-item'
                        ? 'Single Item'
                        : 'Man & Van';
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          setSelectedServiceId(service.id);
                          setQuoteResult(null);
                          setBookingConfirmed(false);
                        }}
                        className={`group relative flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-red-500/70 bg-red-50/90 shadow-sm shadow-red-600/10'
                            : 'border-zinc-200/90 bg-white/95 hover:border-red-200 hover:bg-rose-50/40'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="heroQuickServiceGlow"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-red-500/40"
                          />
                        )}
                        <span
                          className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            active
                              ? 'bg-red-600 text-white shadow-xs'
                              : 'bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span
                          className={`relative min-w-0 truncate text-[11.5px] font-bold ${
                            active
                              ? 'text-red-700'
                              : 'text-zinc-800 group-hover:text-red-600'
                          }`}
                        >
                          {compactLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>

              {/* INTERACTIVE INSTANT QUOTE CARD WITH MAGIC UI BORDER BEAM */}
              <motion.div
                ref={quoteCardRef}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className={`relative mt-5 rounded-2xl p-[1.5px] overflow-hidden shadow-xl shadow-red-900/8 transition-all duration-300 ${
                  quoteHighlight ? 'ring-4 ring-red-500/30 scale-[1.01]' : ''
                }`}
              >
                {/* Rotating Conic Gradient Border Beam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[100%] animate-border-beam bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,#DC2626_305deg,#FB7185_335deg,transparent_360deg)]"
                />

                {/* Card Inner Surface */}
                <div className="relative rounded-[14.5px] bg-white p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-red-600" />
                      <h2 className="text-sm font-bold text-zinc-900">
                        Instant UK Removal Price Calculator
                      </h2>
                    </div>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200/70">
                      No Hidden Fees
                    </span>
                  </div>

                  <form onSubmit={handleCalculateQuote} className="space-y-4">
                    {/* 1. Service Selector Dropdown */}
                    <div className="relative" ref={serviceDropdownRef}>
                      <label className="mb-1.5 block text-xs font-semibold text-zinc-600">
                        What are you moving?
                      </label>
                      <button
                        type="button"
                        onClick={() => setServiceDropdownOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-3 text-left text-sm font-semibold text-zinc-900 transition-all hover:border-zinc-300 hover:bg-white focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/15"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50 text-red-600">
                            <SelectedServiceIcon className="h-4 w-4" />
                          </span>
                          <span>{selectedService.name}</span>
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-zinc-400 transition-transform ${
                            serviceDropdownOpen ? 'rotate-180 text-red-600' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {serviceDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 4 }}
                            transition={{ duration: 0.16 }}
                            className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-64 overflow-y-auto rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xl shadow-zinc-900/10"
                          >
                            {HERO_SERVICES.map((service) => {
                              const Icon = service.icon;
                              const active = service.id === selectedServiceId;
                              return (
                                <button
                                  key={service.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedServiceId(service.id);
                                    setServiceDropdownOpen(false);
                                    setQuoteResult(null);
                                  }}
                                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                                    active
                                      ? 'bg-red-50 font-semibold text-red-700'
                                      : 'text-zinc-700 hover:bg-zinc-50'
                                  }`}
                                >
                                  <span className="flex items-center gap-2.5">
                                    <Icon
                                      className={`h-4 w-4 ${
                                        active ? 'text-red-600' : 'text-zinc-400'
                                      }`}
                                    />
                                    <span>{service.name}</span>
                                  </span>
                                  {active && <Check className="h-4 w-4 text-red-600" />}
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* 2. Pickup & Drop-off Inputs with Swap Button */}
                    <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-zinc-600">
                          Pickup Postcode / City
                        </label>
                        <div className="relative">
                          <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-red-500" />
                          <input
                            type="text"
                            value={pickup}
                            onChange={(e) => setPickup(e.target.value)}
                            placeholder="e.g. Edinburgh EH14"
                            className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 py-2.5 pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                          />
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleSwapLocations}
                        aria-label="Swap pickup and drop-off locations"
                        className="hidden sm:flex absolute left-1/2 top-[34px] z-10 h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 shadow-sm transition-all hover:border-red-300 hover:text-red-600"
                      >
                        <ArrowLeftRight
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            isSwapping ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-zinc-600">
                          Drop-off Postcode / City
                        </label>
                        <div className="relative">
                          <Navigation className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                          <input
                            type="text"
                            value={dropoff}
                            onChange={(e) => setDropoff(e.target.value)}
                            placeholder="e.g. London SW1A"
                            className="w-full rounded-xl border border-zinc-200 bg-zinc-50/70 py-2.5 pl-9 pr-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 3. Property / Load Size Pills (Light & Crimson Theme) */}
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-zinc-600">
                        Property / Load Size
                      </label>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {LOAD_SIZES.map((size) => {
                          const active = loadSize === size.id;
                          return (
                            <button
                              key={size.id}
                              type="button"
                              onClick={() => {
                                setLoadSize(size.id);
                                setQuoteResult(null);
                              }}
                              className={`rounded-xl px-2.5 py-2 text-xs font-semibold transition-all ${
                                active
                                  ? 'bg-red-600 text-white shadow-sm shadow-red-600/20'
                                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-red-200 hover:bg-red-50/50'
                              }`}
                            >
                              {size.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 4. Magic UI Shimmer Button */}
                    <button
                      type="submit"
                      className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-red-600/25 transition-all hover:shadow-red-600/40 active:scale-[0.99] cursor-pointer"
                    >
                      <div className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer-sweep bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                      <span>Get Instant Price</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </form>

                  {/* ANIMATED QUOTE ESTIMATE RESULT DRAWER */}
                  <AnimatePresence>
                    {quoteResult && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                        className="overflow-hidden"
                      >
                        <div className="rounded-xl border border-red-200/80 bg-gradient-to-br from-red-50/80 via-white to-zinc-50 p-4">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <span className="text-[11px] font-bold uppercase tracking-wider text-red-600">
                                Estimated Fixed Price
                              </span>
                              <div className="mt-0.5 flex items-baseline gap-1.5">
                                <span className="text-2xl font-extrabold tracking-tight text-zinc-900">
                                  £{quoteResult.low} – £{quoteResult.high}
                                </span>
                                <span className="text-xs font-medium text-zinc-500">
                                  inc. VAT &amp; Fuel
                                </span>
                              </div>
                            </div>
                            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-800 shadow-sm ring-1 ring-zinc-200">
                              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                              £5M Liability Insured
                            </span>
                          </div>

                          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-zinc-200/70 pt-3 text-xs text-zinc-600">
                            <span className="flex items-center gap-1.5 font-medium text-zinc-800">
                              <Truck className="h-3.5 w-3.5 text-red-600" />
                              {quoteResult.vehicle}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                              {quoteResult.from} → {quoteResult.to}
                            </span>
                          </div>

                          {bookingConfirmed ? (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.96 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200"
                            >
                              <span className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                                <span>
                                  Ref #CL-{quoteResult.low} saved! Call{' '}
                                  <a
                                    href={BUSINESS_INFO.phoneHref}
                                    className="underline font-bold"
                                  >
                                    {BUSINESS_INFO.phoneDisplay}
                                  </a>{' '}
                                  or confirm online.
                                </span>
                              </span>
                              <button
                                type="button"
                                onClick={() => onNavigatePath?.('/contact')}
                                className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700"
                              >
                                Complete Form <ArrowRight className="h-3 w-3" />
                              </button>
                            </motion.div>
                          ) : (
                            <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                              <button
                                type="button"
                                onClick={() => setBookingConfirmed(true)}
                                className="flex items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-red-700 cursor-pointer"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                <span>Lock Quote</span>
                              </button>
                              <button
                                type="button"
                                onClick={handleOpenWhatsAppWithQuote}
                                className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-emerald-700 cursor-pointer"
                              >
                                <MessageCircle className="h-3.5 w-3.5" />
                                <span>WhatsApp</span>
                              </button>
                              <a
                                href={BUSINESS_INFO.bookingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-xs font-bold text-zinc-800 transition-colors hover:border-red-300 hover:text-red-600"
                              >
                                <span>Booking Portal</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              </div>

              {/* MAGIC UI NUMBER TICKER METRICS */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.34 }}
                className="mt-7 grid grid-cols-3 gap-4 border-t border-zinc-200/80 pt-6"
              >
                <div>
                  <p className="text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl">
                    <NumberTicker value={38000} suffix="+" />
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-zinc-500">
                    Families Moved
                  </p>
                </div>
                <div>
                  <p className="text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl">
                    <NumberTicker value={99.4} suffix="%" decimals={1} />
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-zinc-500">
                    Damage-Free Rate
                  </p>
                </div>
                <div>
                  <p className="text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl">
                    <NumberTicker value={60} suffix="s" />
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-zinc-500">
                    Instant Fixed Quote
                  </p>
                </div>
              </motion.div>
            </div>

            {/* ==============================================================
                RIGHT COLUMN: 3D TILT LIGHT-THEME BENTO SHOWCASE + HERO VAN IMAGE
            ============================================================== */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="lg:col-span-6 flex flex-col justify-between"
            >
              <TiltCard3D className="rounded-3xl h-full">
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200/90 bg-gradient-to-br from-white via-rose-50/35 to-slate-50 p-5 sm:p-6 shadow-2xl shadow-zinc-900/10">
                  {/* Subtle Light Crimson Dot Grid & Warm Top Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-dot-grid-soft opacity-60"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red-500/10 blur-3xl"
                  />

                  {/* Panel Header */}
                  <div className="relative flex items-center justify-between border-b border-zinc-200/80 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-red-600">
                          Live UK Intercity Network
                        </span>
                      </div>
                      <h3 className="mt-1 text-base font-bold text-zinc-900">
                        Edinburgh HQ &amp; Nationwide Fleet
                      </h3>
                    </div>
                    <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      24 Vans Active
                    </div>
                  </div>

                  {/* Interactive Light UK Route Map + Citylink Luton Van Showcase */}
                  <div className="relative my-4 flex flex-1 flex-col items-center justify-center">
                    <div className="relative flex h-[300px] sm:h-[360px] w-full items-center justify-center">
                      <svg
                        viewBox="0 0 360 340"
                        className="h-full w-full max-w-[360px] overflow-visible opacity-95"
                        aria-label="UK Intercity Removal Routes Map"
                      >
                        <defs>
                          <linearGradient id="beamGradLight" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#DC2626" stopOpacity="0.25" />
                            <stop offset="50%" stopColor="#E11D48" stopOpacity="1" />
                            <stop offset="100%" stopColor="#DC2626" stopOpacity="0.25" />
                          </linearGradient>
                          <filter id="redGlowLight" x="-40%" y="-40%" width="180%" height="180%">
                            <feGaussianBlur stdDeviation="2.5" result="blur" />
                            <feMerge>
                              <feMergeNode in="blur" />
                              <feMergeNode in="SourceGraphic" />
                            </feMerge>
                          </filter>
                        </defs>

                        {/* Clean Light UK Silhouette Backdrop */}
                        <path
                          d="M175 28 L205 42 L212 72 L226 112 L245 148 L242 182 L268 214 L276 254 L262 288 L224 298 L178 294 L132 308 L112 292 L145 268 L138 238 L156 202 L146 164 L162 128 L150 86 L160 52 Z"
                          fill="rgba(255, 255, 255, 0.92)"
                          stroke="rgba(228, 228, 231, 1)"
                          strokeWidth="2"
                        />

                        {/* Static Route Guide Lines */}
                        {MAP_ROUTES.map((route) => (
                          <path
                            key={`bg-${route.id}`}
                            d={route.d}
                            fill="none"
                            stroke="rgba(220, 38, 38, 0.2)"
                            strokeWidth="1.75"
                            strokeDasharray="4 4"
                          />
                        ))}

                        {/* Animated Crimson Route Beams */}
                        {MAP_ROUTES.map((route) => (
                          <g key={route.id}>
                            <motion.path
                              d={route.d}
                              fill="none"
                              stroke="url(#beamGradLight)"
                              strokeWidth="2.5"
                              filter="url(#redGlowLight)"
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{
                                pathLength: [0, 1, 1],
                                opacity: [0, 1, 0],
                              }}
                              transition={{
                                duration: route.duration,
                                repeat: Infinity,
                                delay: route.delay,
                                ease: 'easeInOut',
                              }}
                            />
                            <circle r="3.4" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.2">
                              <animateMotion
                                dur={`${route.duration}s`}
                                begin={`${route.delay}s`}
                                repeatCount="indefinite"
                                path={route.d}
                              />
                            </circle>
                          </g>
                        ))}

                        {/* Pulsing City Nodes */}
                        {MAP_CITIES.map((city) => (
                          <g key={city.id} transform={`translate(${city.x}, ${city.y})`}>
                            <circle
                              r={city.hub ? 12 : 7}
                              fill="rgba(220, 38, 38, 0.16)"
                              className="animate-ping"
                              style={{ transformOrigin: '0px 0px', animationDuration: '2.6s' }}
                            />
                            <circle
                              r={city.hub ? 5.5 : 4}
                              fill={city.hub ? '#DC2626' : '#F43F5E'}
                              stroke="#FFFFFF"
                              strokeWidth="1.6"
                            />
                            <text
                              x={city.id === 'bristol' || city.id === 'manchester' ? -10 : 10}
                              y={4}
                              textAnchor={
                                city.id === 'bristol' || city.id === 'manchester'
                                  ? 'end'
                                  : 'start'
                              }
                              className="fill-zinc-800 text-[11px] font-bold tracking-tight"
                            >
                              {city.name}
                            </text>
                          </g>
                        ))}
                      </svg>

                      {/* Floating Trust Badges Pill (Top-Right inside visual) */}
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute right-0 top-1 hidden sm:flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-zinc-900 shadow-lg shadow-zinc-900/5 backdrop-blur-md"
                      >
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        <span>5.0★ Google Reviews</span>
                        <span className="text-zinc-300">·</span>
                        <span className="text-emerald-700 font-bold">£5M Insured</span>
                      </motion.div>

                      {/* Floating Live Fleet Telemetry Card (Top-Left inside visual) */}
                      <motion.div
                        animate={{ y: [0, 5, 0] }}
                        transition={{
                          duration: 5.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: 0.4,
                        }}
                        className="absolute left-0 top-2 max-w-[205px] rounded-2xl border border-zinc-200/90 bg-white/95 p-3 shadow-lg shadow-zinc-900/5 backdrop-blur-md"
                      >
                        <div className="flex items-center gap-2">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                            On Schedule
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-bold text-zinc-900">
                          Luton Van #12
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          Edinburgh → London
                        </p>
                      </motion.div>
                    </div>

                    {/* Previous Hero Fleet Van Image Showcase */}
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="relative mt-4 flex w-full items-center justify-between gap-4 rounded-2xl border border-zinc-200/80 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-sm"
                    >
                      <div className="min-w-0 space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-red-600">
                          Our Branded Fleet
                        </p>
                        <p className="text-sm font-extrabold text-zinc-900 truncate">
                          Tail-Lift Luton Vans &amp; 7.5t Lorries
                        </p>
                        <p className="text-[11px] text-zinc-500">
                          Same-day &amp; next-day UK intercity runs
                        </p>
                        <a
                          href={BUSINESS_INFO.phoneHref}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-700 hover:text-red-600"
                        >
                          <Phone className="h-3 w-3 text-red-600" />
                          <span>Dispatch: {BUSINESS_INFO.phoneDisplay}</span>
                        </a>
                      </div>
                      <img
                        src="/images/banner2.png"
                        alt="Citylink Movers Luton Removal Van"
                        className="h-24 sm:h-28 w-auto shrink-0 object-contain drop-shadow-md transition-transform duration-500 hover:scale-105"
                      />
                    </motion.div>
                  </div>

                  {/* Bottom Bento Overlay: Magic UI Animated Live Booking Feed (Light Theme) */}
                  <div className="relative rounded-2xl border border-zinc-200/90 bg-white/95 p-3.5 shadow-sm backdrop-blur-md">
                    <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3 w-3 text-red-600" />
                        Live Booking Feed
                      </span>
                      <span className="text-emerald-700 font-bold">Verified</span>
                    </div>

                    <div className="h-11 overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentBooking.id}
                          initial={{ y: 18, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -18, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                          className="flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-50 text-xs font-bold text-red-600 ring-1 ring-red-200">
                              {currentBooking.customer.charAt(0)}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-zinc-900">
                                {currentBooking.customer} booked{' '}
                                <span className="text-red-600">
                                  {currentBooking.service}
                                </span>
                              </p>
                              <p className="truncate text-[11px] text-zinc-500">
                                {currentBooking.route}
                              </p>
                            </div>
                          </div>
                          <span className="shrink-0 text-[11px] font-medium text-zinc-400">
                            {currentBooking.time}
                          </span>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </TiltCard3D>

              {/* RIGHT COLUMN MATCHING TRUST STRIP (ALIGNS WITH LEFT METRICS) */}
              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-zinc-200/80 pt-6">
                <div>
                  <p className="text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl">
                    £5M
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-zinc-500">
                    Liability Insured
                  </p>
                </div>
                <div>
                  <p className="text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl">
                    5.0★
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-zinc-500">
                    Google Rating
                  </p>
                </div>
                <div>
                  <p className="text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl">
                    7 Days
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-zinc-500">
                    8am – 10pm Dispatch
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BOTTOM INFINITE MARQUEE STRIP (UK CITIES COVERAGE — LIGHT THEME)
      ==================================================================== */}
      <div className="border-y border-zinc-200/80 bg-zinc-50/80 py-4 overflow-hidden">
        <div className="animate-marquee flex items-center">
          {[...UK_CITIES_MARQUEE, ...UK_CITIES_MARQUEE].map((city, idx) => (
            <div key={`${city}-${idx}`} className="flex items-center">
              <span className="px-6 text-sm font-bold tracking-tight text-zinc-700 transition-colors hover:text-red-600">
                {city}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default CitylinkHero;
