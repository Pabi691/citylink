import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Aceternity UI Light-Theme Mouse-Tracking Spotlight Card
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(220, 38, 38, 0.085)',
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const divRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`group relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-300/80 hover:shadow-xl hover:shadow-red-900/8 ${className}`}
    >
      {/* Mouse-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      {/* Top crimson accent beam on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Magic UI Light-Theme Rotating Conic Border Beam Container
 */
export function BorderBeamCard({
  children,
  className = '',
  innerClassName = '',
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl p-[1.5px] shadow-xl shadow-red-900/8 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[100%] animate-border-beam bg-[conic-gradient(from_0deg,transparent_0deg,transparent_255deg,#DC2626_305deg,#FB7185_335deg,transparent_360deg)]"
      />
      <div
        className={`relative h-full rounded-[22.5px] bg-white ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Magic UI Shimmer Badge for Section Headers
 */
export function ShinySectionBadge({
  icon,
  text,
}: {
  icon?: React.ReactNode;
  text: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-red-200/90 bg-white/95 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-red-700 shadow-xs"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer-sweep bg-gradient-to-r from-transparent via-red-500/15 to-transparent"
      />
      {icon}
      <span className="relative">{text}</span>
    </motion.div>
  );
}
