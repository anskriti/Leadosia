'use client';

import React, { useState } from 'react';
import { Settings, Bell, ShieldCheck, CheckCircle2, Save } from 'lucide-react';
import { useAuth } from '@/lib/auth/AuthContext';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

export default function DashboardSettingsPage() {
  const { profile } = useAuth();

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);
  const [legalUpdates, setLegalUpdates] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    fireSubmissionConfetti();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
          Account Settings
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure notifications, alerts, and operational communication preferences
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-soft-xs space-y-6">
        {saved && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>Your notification settings have been updated.</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-5">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 font-heading">
              Communication Preferences
            </h3>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <div className="text-xs font-bold text-slate-800">Email Notifications</div>
                <div className="text-[11px] text-slate-500">
                  Receive match updates, title verification notes, and inquiry notifications.
                </div>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <div className="text-xs font-bold text-slate-800">WhatsApp Operational Updates</div>
                <div className="text-[11px] text-slate-500">
                  Receive time-sensitive site visit confirmations and coordinate directly with our desk.
                </div>
              </div>
              <input
                type="checkbox"
                checked={whatsappAlerts}
                onChange={(e) => setWhatsappAlerts(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <div className="text-xs font-bold text-slate-800">Legal &amp; Title Verification Bulletins</div>
                <div className="text-[11px] text-slate-500">
                  Updates on document review standards and Kolkata property regulations.
                </div>
              </div>
              <input
                type="checkbox"
                checked={legalUpdates}
                onChange={(e) => setLegalUpdates(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-soft-xs transition-colors flex items-center gap-1.5 btn-interactive btn-gleam"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Settings</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
