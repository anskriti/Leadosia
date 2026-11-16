'use client';

import React from 'react';
import Link from 'next/link';
import { Inbox, Home, Mail, Phone, Clock, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';

export default function DashboardEnquiriesPage() {
  const { user, profile } = useAuth();
  const isBuyer = profile?.primaryAccountType === 'buyer';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
          My Enquiries &amp; Consultations
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          View property viewing inquiries, verification updates, and communications
        </p>
      </div>

      {/* Overview Info Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-soft-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Inbox className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold font-heading text-slate-900">
              Direct Desk Matchmaking Status
            </h2>
            <p className="text-xs text-slate-500">
              {user?.email ? `Associated with ${user.email}` : 'Signed in user'}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-slate-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Controlled Contact Routing &amp; Privacy</span>
          </div>
          <p className="leading-relaxed">
            Leadosia safeguards your contact credentials. When you request a site visit or property inquiry, our operational desk reviews property availability and coordinates directly with verified authorized representatives before connecting parties.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/real-estate/properties"
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-xs transition-colors flex items-center gap-1.5"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Browse Properties for Inquiry</span>
          </Link>
          <a
            href="tel:+919051707811"
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-blue-600" />
            <span>Marketplace Desk (+91 90517 07811)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
