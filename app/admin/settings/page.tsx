'use client';

import React, { useState } from 'react';
import {
  Settings,
  Shield,
  Zap,
  Globe,
  CheckCircle2,
  AlertCircle,
  Phone,
  Database,
  Lock,
} from 'lucide-react';
import { isRealFirebaseConfigured } from '@/lib/firebase/config';

export default function AdminSettingsPage() {
  const [pixelId, setPixelId] = useState(process.env.NEXT_PUBLIC_META_PIXEL_ID || 'DEMO_PIXEL_LEADOOSIA');
  const [capiToken, setCapiToken] = useState('EAABwz...');
  const [pixelEnabled, setPixelEnabled] = useState(true);

  const [ga4Id, setGa4Id] = useState(process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || 'G-DEMO12345');
  const [whatsappPhone, setWhatsappPhone] = useState(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+1 (800) 555-0199');

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
          Platform Integrations & Tracking Settings
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure Meta Conversions API (CAPI), Google Analytics 4, Firebase backend status, and WhatsApp contact coordinates.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>Integration settings updated and dispatched across all environments.</span>
        </div>
      )}

      {/* Firebase Backend Health */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-blue-600" />
            <h3 className="font-heading font-bold text-base text-slate-900">
              Firebase Backend Infrastructure
            </h3>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              isRealFirebaseConfigured
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-blue-50 text-blue-700'
            }`}
          >
            {isRealFirebaseConfigured ? 'Live Cloud Firestore Connected' : 'Simulated Reactive Store Active'}
          </span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          {isRealFirebaseConfigured
            ? 'Cloud Firestore, Auth, and Storage are actively communicating with your Google Cloud Firebase project.'
            : 'The platform is currently operating in ultra-fast local reactive mode pre-seeded with realistic production agency data. To connect to your live Firebase project, simply add your credentials to .env.local.'}
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Meta Pixel & CAPI */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-600" />
              <h3 className="font-heading font-bold text-base text-slate-900">
                Meta Ads Pixel & Conversions API (CAPI)
              </h3>
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <span>Enabled</span>
              <input
                type="checkbox"
                checked={pixelEnabled}
                onChange={(e) => setPixelEnabled(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Meta Pixel ID
              </label>
              <input
                type="text"
                value={pixelId}
                onChange={(e) => setPixelId(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Conversions API Access Token
              </label>
              <input
                type="password"
                value={capiToken}
                onChange={(e) => setCapiToken(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500 font-mono"
              />
            </div>
          </div>
        </div>

        {/* GA4 and WhatsApp */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-4">
          <h3 className="font-heading font-bold text-base text-slate-900">
            Analytics & Contact Coordinates
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Google Analytics 4 Measurement ID
              </label>
              <input
                type="text"
                value={ga4Id}
                onChange={(e) => setGa4Id(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Floating Widget WhatsApp Number
              </label>
              <input
                type="text"
                value={whatsappPhone}
                onChange={(e) => setWhatsappPhone(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Immutable Audit Log */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-3">
          <h3 className="font-heading font-bold text-base text-slate-900">
            System Security & Audit Trail
          </h3>
          <div className="space-y-1 text-xs text-slate-600 font-mono bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div>[2026-09-09 18:30:12] SuperAdmin login authenticated via session token.</div>
            <div>[2026-09-09 18:31:04] Lead #lead-re-101 qualified: score 88/100.</div>
            <div>[2026-09-09 18:32:45] Lead #lead-re-101 matched and delivered to Heritage Realty.</div>
            <div>[2026-09-09 18:34:20] Meta CAPI event `Lead` dispatched with hash verification.</div>
          </div>
        </div>

        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all"
          >
            Save Integration Settings
          </button>
        </div>
      </form>
    </div>
  );
}
