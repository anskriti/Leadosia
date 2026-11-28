import React from 'react';
import Link from 'next/link';
import { TrendingUp, Home, Search, PhoneCall, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 sm:px-6 text-center py-20">
      <div className="w-20 h-20 rounded-3xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center mx-auto mb-6 shadow-soft-md animate-bounce">
        <span className="font-heading font-black text-2xl">404</span>
      </div>

      <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-heading mb-2">
        Route Not Found
      </span>

      <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-navy-900 tracking-tight max-w-md">
        This Pipeline Path Does Not Exist
      </h1>

      <p className="mt-3 text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
        The page you are looking for has either been moved, updated, or never entered our lead routing funnel.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-xs text-white shadow-md transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/real-estate/properties"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-200 font-semibold text-xs text-slate-700 hover:bg-slate-50 transition-all"
        >
          <Search className="w-4 h-4 text-slate-400" />
          <span>Browse Properties</span>
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 font-semibold text-xs text-white transition-all"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Contact Desk</span>
        </Link>
      </div>
    </div>
  );
}
