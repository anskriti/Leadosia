'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Mail,
  CheckCircle2,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  LogOut,
  ExternalLink,
  Inbox,
  Info,
} from 'lucide-react';
import BrandLogo from '@/components/public/BrandLogo';
import { useAuth } from '@/lib/auth/AuthContext';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

export default function VerifyEmailPage() {
  const router = useRouter();
  const { user, profile, reloadUser, sendVerification, signOut, isAuthenticated, loading } = useAuth();

  const [cooldown, setCooldown] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // If user is already verified (or Google user), advance to onboarding or dashboard
  useEffect(() => {
    if (!loading && isAuthenticated && user) {
      if (user.emailVerified) {
        fireSubmissionConfetti();
        if (!profile?.primaryAccountType) {
          router.replace('/onboarding');
        } else if (profile?.onboarding?.buyerCompleted || profile?.onboarding?.sellerCompleted) {
          router.replace('/dashboard');
        } else {
          router.replace('/onboarding');
        }
      }
    }
  }, [user, profile, isAuthenticated, loading, router]);

  // Cooldown timer
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown((prev) => prev - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const handleCheckStatus = async () => {
    setIsChecking(true);
    setStatusMessage(null);
    setErrorMessage(null);

    try {
      const updatedUser = await reloadUser();

      if (updatedUser?.emailVerified) {
        fireSubmissionConfetti();
        setStatusMessage('Your email has been successfully verified! Redirecting...');
        setTimeout(() => {
          if (!profile?.primaryAccountType) {
            router.push('/onboarding');
          } else {
            router.push('/dashboard');
          }
        }, 1200);
      } else {
        setStatusMessage('Email not verified yet. Please check your inbox and click the verification link.');
      }
    } catch (err: any) {
      setErrorMessage('Could not refresh verification status. Please try again.');
    } finally {
      setIsChecking(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0) return;
    setIsResending(true);
    setStatusMessage(null);
    setErrorMessage(null);

    try {
      const res = await sendVerification();
      if (res.success) {
        setCooldown(60);
        setStatusMessage(
          `Verification email sent to ${user?.email || 'your email'}! If not in your primary inbox, please check your Spam, Junk, or Promotions folder.`
        );
      } else {
        setErrorMessage(res.error || 'Failed to resend verification email.');
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Error sending verification email.');
    } finally {
      setIsResending(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  };

  const isGmail = user?.email?.toLowerCase().endsWith('@gmail.com');

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-4">
        <Link href="/" className="inline-block transition-transform hover:scale-[1.02]">
          <BrandLogo variant="full" size="md" />
        </Link>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-white/95 backdrop-blur-md py-8 px-6 sm:px-10 shadow-soft-xl rounded-3xl border border-slate-200/80 text-center space-y-5">
          <div className="w-16 h-16 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-soft-xs">
            <Mail className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight font-heading">
              Verify Your Email Address
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
              We&apos;ve sent a verification link to{' '}
              <span className="font-semibold text-slate-900">{user?.email || 'your email'}</span>.
              Please click the link to activate your account.
            </p>
          </div>

          {/* Quick email client launcher */}
          {isGmail && (
            <a
              href="https://mail.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              <Inbox className="w-3.5 h-3.5 text-blue-600" />
              <span>Open Gmail</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          )}

          {/* Spam / Junk Notice Box */}
          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-left space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
              <Info className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Can&apos;t find the email?</span>
            </div>
            <p className="text-[11px] text-amber-800 leading-relaxed pl-6">
              Check your <strong>Spam</strong>, <strong>Junk</strong>, or <strong>Promotions</strong> folder. Verification emails are sent from <span className="font-mono text-[10px] text-amber-900">noreply@leadosia-ee9ad.firebaseapp.com</span> and may take 1–2 minutes to arrive.
            </p>
          </div>

          {/* Feedback Banners */}
          {statusMessage && (
            <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-800 text-left flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>{statusMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 text-left flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="space-y-2.5 pt-1">
            {/* Primary Action: Check status */}
            <button
              type="button"
              onClick={handleCheckStatus}
              disabled={isChecking}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:from-navy-800 hover:via-blue-500 hover:to-blue-600 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 active:scale-[0.98] btn-interactive btn-gleam"
            >
              {isChecking ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Checking Verification...</span>
                </>
              ) : (
                <>
                  <span>I&apos;ve Verified My Email</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Secondary Action: Resend email */}
            <button
              type="button"
              onClick={handleResend}
              disabled={cooldown > 0 || isResending}
              className="w-full py-3 px-4 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isResending ? (
                <span>Sending...</span>
              ) : cooldown > 0 ? (
                <span>Resend available in {cooldown}s</span>
              ) : (
                <span>Resend Verification Email</span>
              )}
            </button>

            {/* Tertiary Action: Continue to Onboarding / Dashboard (Verify Later) */}
            <button
              type="button"
              onClick={() => {
                if (!profile?.primaryAccountType) {
                  router.push('/onboarding');
                } else if (profile?.onboarding?.buyerCompleted || profile?.onboarding?.sellerCompleted) {
                  router.push('/dashboard');
                } else {
                  router.push('/onboarding');
                }
              }}
              className="w-full py-2.5 px-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-slate-100 text-slate-600 hover:text-slate-800 font-semibold text-xs transition-all flex items-center justify-center gap-1.5"
            >
              <span>Continue to {profile?.primaryAccountType ? 'Dashboard' : 'Onboarding'} (Verify Later)</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <button
              type="button"
              onClick={handleSignOut}
              className="hover:text-slate-800 flex items-center gap-1.5 transition-colors font-medium"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign in with different account</span>
            </button>

            <Link href="/contact" className="hover:text-blue-600 font-medium">
              Need help?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
