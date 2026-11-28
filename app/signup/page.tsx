'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  User as UserIcon,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Home,
  Building2,
  Handshake,
  CheckCircle2,
} from 'lucide-react';
import BrandLogo from '@/components/public/BrandLogo';
import { useAuth } from '@/lib/auth/AuthContext';
import { AccountType } from '@/types/auth';
import CaptchaBox from '@/components/auth/CaptchaBox';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

export default function SignupPage() {
  const router = useRouter();
  const { signUp, signInWithGoogleAuth, isAuthenticated, user, profile, loading: authLoading } = useAuth();

  // Form states
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accountType, setAccountType] = useState<AccountType | null>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [captchaVerified, setCaptchaVerified] = useState(false);

  // If already authenticated and onboarded, redirect to dashboard
  useEffect(() => {
    if (!authLoading && isAuthenticated && user) {
      if (profile?.primaryAccountType && (profile?.onboarding?.buyerCompleted || profile?.onboarding?.sellerCompleted)) {
        router.replace('/dashboard');
      } else if (!profile?.primaryAccountType) {
        router.replace('/onboarding');
      } else {
        router.replace('/dashboard');
      }
    }
  }, [isAuthenticated, authLoading, user, profile, router]);

  // Simple password strength calculation
  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return { score: 0, label: '', color: '' };
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd) || /[a-z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    switch (score) {
      case 1:
        return { score: 1, label: 'Weak (min 8 characters)', color: 'bg-rose-500 text-rose-600' };
      case 2:
        return { score: 2, label: 'Fair', color: 'bg-amber-500 text-amber-600' };
      case 3:
        return { score: 3, label: 'Good', color: 'bg-blue-500 text-blue-600' };
      case 4:
      default:
        return { score: 4, label: 'Strong', color: 'bg-emerald-500 text-emerald-600' };
    }
  };

  const strength = getPasswordStrength(password);

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // 1. Validation
    if (!fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please verify both fields.');
      return;
    }
    if (!accountType) {
      setErrorMessage('Please select how you would like to use Leadosia (Buyer or Seller).');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await signUp(email.trim(), password, fullName.trim(), accountType);

      if (res.success) {
        fireSubmissionConfetti();
        // Redirect to email verification notice or onboarding directly
        router.push('/verify-email');
      } else {
        setErrorMessage(res.error || 'Account creation could not be completed. Please try again.');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'An unexpected error occurred during signup.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setErrorMessage(null);

    // If account type is selected, pass it; otherwise Google user will be prompted on /onboarding
    setIsGoogleSubmitting(true);

    try {
      const res = await signInWithGoogleAuth(accountType || undefined);

      if (res.success) {
        fireSubmissionConfetti();
        if (res.isNewUser || !res.profile?.primaryAccountType) {
          router.push('/onboarding');
        } else {
          router.push('/dashboard');
        }
      } else {
        setErrorMessage(res.error || 'Google signup could not be completed.');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Google signup encountered an error.');
    } finally {
      setIsGoogleSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link href="/" className="inline-block transition-transform hover:scale-[1.02]">
          <BrandLogo variant="full" size="md" />
        </Link>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-heading">
            Create Your Account
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
            Join Leadosia and take the next step in your property journey.
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg px-4 sm:px-0">
        <div className="bg-white/95 backdrop-blur-md py-8 px-6 sm:px-10 shadow-soft-xl rounded-3xl border border-slate-200/80 space-y-6">
          {/* Error Banner */}
          {errorMessage && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2.5 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="flex-1 font-medium leading-relaxed">{errorMessage}</div>
            </div>
          )}

          {/* Google Button */}
          <button
            type="button"
            onClick={handleGoogleSignUp}
            disabled={isGoogleSubmitting || isSubmitting}
            className="w-full py-3.5 px-4 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-soft-xs transition-all flex items-center justify-center gap-3 disabled:opacity-50 active:scale-[0.98]"
          >
            {isGoogleSubmitting ? (
              <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
            )}
            <span>Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative bg-white px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              OR
            </div>
          </div>

          <form onSubmit={handleEmailSignUp} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 text-left">
                Full name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <UserIcon className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full pl-10 pr-3.5 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 text-left">
                Email address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-3.5 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 text-left">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password (min 8 characters)"
                  className="w-full pl-10 pr-10 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength indicator */}
              {password && (
                <div className="mt-2 space-y-1">
                  <div className="grid grid-cols-4 gap-1.5 h-1.5">
                    <div className={`rounded-full ${strength.score >= 1 ? strength.color.split(' ')[0] : 'bg-slate-200'}`} />
                    <div className={`rounded-full ${strength.score >= 2 ? strength.color.split(' ')[0] : 'bg-slate-200'}`} />
                    <div className={`rounded-full ${strength.score >= 3 ? strength.color.split(' ')[0] : 'bg-slate-200'}`} />
                    <div className={`rounded-full ${strength.score >= 4 ? strength.color.split(' ')[0] : 'bg-slate-200'}`} />
                  </div>
                  <div className="text-[10px] text-right text-slate-500">
                    Strength: <span className="font-semibold">{strength.label}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 text-left">
                Confirm password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="w-full pl-10 pr-10 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Account Type Selection (Mutually Exclusive) */}
            <div className="pt-2 space-y-3 text-left">
              <div>
                <h3 className="text-xs font-bold text-slate-900 font-heading">
                  How would you like to use Leadosia?
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">Choose one option to continue.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Option 1: Buyer */}
                <button
                  type="button"
                  onClick={() => setAccountType('buyer')}
                  className={`p-3.5 rounded-2xl border text-left transition-all relative ${
                    accountType === 'buyer'
                      ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20 shadow-soft-xs'
                      : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100/70'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                        accountType === 'buyer' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      <Home className="w-4 h-4" />
                    </div>
                    {accountType === 'buyer' && (
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    )}
                  </div>
                  <div className="mt-2.5">
                    <div className="text-xs font-bold text-slate-900">Buyer</div>
                    <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">
                      Discover resale properties in Kolkata.
                    </p>
                  </div>
                </button>

                {/* Option 2: Seller */}
                <button
                  type="button"
                  onClick={() => setAccountType('seller')}
                  className={`p-3.5 rounded-2xl border text-left transition-all relative ${
                    accountType === 'seller'
                      ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20 shadow-soft-xs'
                      : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100/70'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                        accountType === 'seller' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      <Building2 className="w-4 h-4" />
                    </div>
                    {accountType === 'seller' && (
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    )}
                  </div>
                  <div className="mt-2.5">
                    <div className="text-xs font-bold text-slate-900">Owner / Seller</div>
                    <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">
                      List your resale property for matching.
                    </p>
                  </div>
                </button>

                {/* Option 3: Broker */}
                <button
                  type="button"
                  onClick={() => setAccountType('broker')}
                  className={`p-3.5 rounded-2xl border text-left transition-all relative ${
                    accountType === 'broker'
                      ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20 shadow-soft-xs'
                      : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100/70'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                        accountType === 'broker' ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      <Handshake className="w-4 h-4" />
                    </div>
                    {accountType === 'broker' && (
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    )}
                  </div>
                  <div className="mt-2.5">
                    <div className="text-xs font-bold text-slate-900">Broker / Promoter</div>
                    <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">
                      Co-broker verified inventory in Kolkata.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Captcha & Security */}
            <CaptchaBox
              action="signup"
              onVerify={(verified) => setCaptchaVerified(verified)}
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || isGoogleSubmitting || !accountType}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:from-navy-800 hover:via-blue-500 hover:to-blue-600 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.98] btn-interactive btn-gleam"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="pt-2 text-center text-xs text-slate-500">
            <span>Already have an account? </span>
            <Link
              href="/login"
              className="font-bold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
