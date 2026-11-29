'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BrandLogo from '@/components/public/BrandLogo';
import { useClientAuth, PRECONFIGURED_CLIENTS } from '@/lib/auth/ClientAuthContext';
import {
  Building2,
  KeyRound,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Mail,
  CheckCircle2,
} from 'lucide-react';

export default function ClientLoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, isLoading } = useClientAuth();

  const isDev = process.env.NODE_ENV === 'development';
  const [email, setEmail] = useState(isDev ? 'client@heritage.com' : '');
  const [password, setPassword] = useState(isDev ? 'Client2026!' : '');
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/client');
    }
  }, [isAuthenticated, isLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        router.push('/client');
      } else {
        setError(res.error || 'Access verification failed. Check your credentials.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during sign-in.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickClientSelect = (clientId: string) => {
    const client = PRECONFIGURED_CLIENTS[clientId];
    if (client) {
      setEmail(client.representativeEmail);
      setPassword('Client2026!');
      setError(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col justify-between selection:bg-blue-600 selection:text-white font-sans">
      {/* Top Header */}
      <header className="h-16 bg-white border-b border-slate-200/90 px-6 sm:px-12 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <BrandLogo variant="full" size="sm" />
          <div className="border-l border-slate-200 pl-3">
            <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider font-heading">
              Client Opportunity Portal
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Partner Workspace</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 my-6">
        <div className="w-full max-w-md">
          {/* Title Area */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600 text-white shadow-soft-md mb-4">
              <Building2 className="w-7 h-7" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 tracking-tight">
              Client Portal Sign In
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Sign in with your partner company credentials to view allocated qualified leads and performance telemetry.
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-soft-lg">
            {error && (
              <div className="mb-6 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-500" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Authorized Partner Email */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5 font-heading">
                  Authorized Partner Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="partner@company.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-medium"
                  />
                </div>
              </div>

              {/* Partner Password */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5 font-heading">
                  Partner Password
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showKey ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 py-3 px-4 rounded-xl font-heading font-semibold text-sm text-white bg-blue-600 hover:bg-blue-700 shadow-soft-sm hover:shadow-soft-md transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Enter Workspace</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Selector (Development Only) */}
            {isDev && (
              <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5 text-center">
                  Select Client Account (Dev Only)
                </div>
                <div className="space-y-1.5">
                  {Object.values(PRECONFIGURED_CLIENTS).map((client) => {
                    const isSelected = email === client.representativeEmail;
                    return (
                      <button
                        key={client.id}
                        type="button"
                        onClick={() => handleQuickClientSelect(client.id)}
                        className={`w-full p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50/60'
                            : 'border-slate-100 hover:border-slate-200 bg-slate-50/60 hover:bg-slate-50'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-800">{client.companyName}</div>
                          <div className="text-[10px] text-slate-500 truncate">{client.representativeEmail}</div>
                        </div>
                        {isSelected ? (
                          <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        ) : (
                          <span className="text-[10px] text-slate-400 font-semibold">{client.industry.split(' ')[0]}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 text-center text-slate-400 text-xs">
            Need partner access or lost key? Contact{' '}
            <a href="mailto:support@leadosia.com" className="text-blue-600 font-semibold hover:underline">
              support@leadosia.com
            </a>
          </div>
        </div>
      </main>

      {/* Bottom Footer */}
      <footer className="h-12 border-t border-slate-200/80 px-6 flex items-center justify-center text-slate-400 text-xs">
        <span>© {new Date().getFullYear()} leadosia. Private Customer Opportunity Portal.</span>
      </footer>
    </div>
  );
}
