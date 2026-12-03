import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Truck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export function NotFoundPage() {
  useEffect(() => {
    document.title = `Page Not Found | ${BUSINESS_INFO.name}`;
  }, []);

  return (
    <div className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-xl px-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-600 ring-1 ring-red-200">
          <Truck className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-4xl font-extrabold text-zinc-900">404</h1>
        <p className="mt-2 text-lg font-bold text-zinc-800">
          Oops! That page couldn’t be found.
        </p>
        <p className="mt-2 text-sm text-zinc-600">
          Let’s get you back on track to your Edinburgh or UK intercity removal quote.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
