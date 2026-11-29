'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import BrandLogo from '@/components/public/BrandLogo';
import { useAdminAuth, AdminRole } from '@/lib/auth/AdminAuthContext';
import {
  ShieldCheck,
  Lock,
  Mail,
  KeyRound,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  AlertCircle,
  Terminal,
  CheckCircle2,
} from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, isLoading } = useAdminAuth();

  const isDev = process.env.NODE_ENV === 'development';
  const [email, setEmail] = useState(isDev ? 'admin@leadosia.com' : '');
  const [password, setPassword] = useState(isDev ? 'Leadosia2026!' : '');
  const [role, setRole] = useState<AdminRole>('superAdmin');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.replace('/admin');
    }
  }, [isAuthenticated, isLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await login(email, password, role);
      if (res.success) {
        router.push('/admin');
      } else {
        setError(res.error || 'Authentication failed. Please check your credentials.');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during login.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillDemo = (demoRole: AdminRole) => {
    setEmail('admin@leadosia.com');
    setPassword('Leadosia2026!');
    setRole(demoRole);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#070D1D] text-white flex flex-col justify-between selection:bg-blue-600 selection:text-white relative overflow-hidden font-sans">
      {/* Background glow graphics */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-navy-900/40 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Security Bar */}
      <header className="h-16 border-b border-white/10 px-6 sm:px-12 flex items-center justify-between relative z-10 backdrop-blur-md bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <BrandLogo variant="full" size="sm" />
          <div className="border-l border-white/20 pl-3">
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-widest font-heading">
              Growth Control Room
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Restricted Portal</span>
        </div>
      </header>

      {/* Main Login Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 relative z-10">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 shadow-glow-blue mb-4 border border-blue-400/30">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-heading tracking-tight text-white">
              Internal Staff Sign In
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Authentication required to access real-time telemetry, lead intelligence & campaign controls.
            </p>
          </div>

          {/* Form Box */}
          <div className="bg-[#0D182E]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
            {error && (
              <div className="mb-6 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Work Email */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 font-heading">
                  Staff Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@leadosia.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-blue-500 focus:bg-white/[0.06] transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-heading">
                    Password / Access Key
                  </label>
                </div>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-blue-500 focus:bg-white/[0.06] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Role Assignment */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5 font-heading">
                  Operational Clearance Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as AdminRole)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#091224] border border-white/10 text-white text-sm focus:outline-none focus:border-blue-500 transition-all font-sans"
                >
                  <option value="superAdmin">Super Administrator (Full System Clearance)</option>
                  <option value="marketing">Marketing Director (Campaigns & Attribution)</option>
                  <option value="sales">Sales Lead Qualifier (Scoring & Distribution)</option>
                  <option value="seo">SEO & Content Manager (SERP Engine)</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 py-3 px-4 rounded-xl font-heading font-semibold text-sm text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-glow-blue transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Enter Control Room</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Fill Buttons (Development Only) */}
            {isDev && (
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 text-center">
                  Quick Fill Demo Credentials (Dev Only)
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => fillDemo('superAdmin')}
                    className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] font-semibold text-slate-300 hover:text-white transition-colors text-left"
                  >
                    ⚡ Super Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => fillDemo('marketing')}
                    className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] font-semibold text-slate-300 hover:text-white transition-colors text-left"
                  >
                    📈 Marketing Dir
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Security Notice */}
          <div className="mt-6 text-center text-slate-500 text-[11px] flex items-center justify-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-slate-600" />
            <span>Encrypted Session • Leadosia Security Gateway</span>
          </div>
        </div>
      </main>

      {/* Footer info */}
      <footer className="h-12 border-t border-white/10 px-6 flex items-center justify-center text-slate-500 text-[11px]">
        <span>© {new Date().getFullYear()} leadosia. Restricted Internal Administrative System.</span>
      </footer>
    </div>
  );
}
