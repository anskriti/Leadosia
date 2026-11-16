'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { applyActionCode } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { useAuth } from '@/lib/auth/AuthContext';
import { CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import BrandLogo from '@/components/public/BrandLogo';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';

function AuthCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get('mode');
  const oobCode = searchParams.get('oobCode');

  const { reloadUser, refreshProfile } = useAuth();
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing');
  const [message, setMessage] = useState<string>('Processing authentication action...');

  useEffect(() => {
    async function handleAuthAction() {
      if (!mode || !oobCode) {
        setStatus('error');
        setMessage('Missing required authentication parameters.');
        return;
      }

      // If resetPassword, redirect to /reset-password
      if (mode === 'resetPassword') {
        router.replace(`/reset-password?oobCode=${encodeURIComponent(oobCode)}`);
        return;
      }

      // If verifyEmail, apply the code
      if (mode === 'verifyEmail') {
        if (!auth) {
          setStatus('error');
          setMessage('Firebase Auth service not ready.');
          return;
        }

        try {
          await applyActionCode(auth, oobCode);
          await reloadUser();
          await refreshProfile();
          fireSubmissionConfetti();
          setStatus('success');
          setMessage('Your email address has been verified successfully!');

          setTimeout(() => {
            router.push('/dashboard');
          }, 2000);
        } catch (err: any) {
          console.error('[Action Code Error]', err);
          setStatus('error');
          setMessage(
            'This verification link is invalid, expired, or has already been used. Please request a new one.'
          );
        }
        return;
      }

      // Default
      setStatus('error');
      setMessage(`Unsupported authentication action: ${mode}`);
    }

    handleAuthAction();
  }, [mode, oobCode, router, reloadUser, refreshProfile]);

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-4">
        <Link href="/" className="inline-block transition-transform hover:scale-[1.02]">
          <BrandLogo variant="full" size="md" />
        </Link>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <div className="bg-white/95 backdrop-blur-md py-8 px-6 sm:px-10 shadow-soft-xl rounded-3xl border border-slate-200/80 text-center space-y-6">
          {status === 'processing' && (
            <div className="space-y-3">
              <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs text-slate-500 font-medium">{message}</p>
            </div>
          )}

          {status === 'success' && (
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h1 className="text-xl font-bold font-heading text-slate-900">
                  Verification Complete
                </h1>
                <p className="text-xs text-slate-600">{message}</p>
              </div>
              <div className="pt-2">
                <Link
                  href="/dashboard"
                  className="w-full py-3.5 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Continue to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h1 className="text-xl font-bold font-heading text-slate-900">
                  Action Link Error
                </h1>
                <p className="text-xs text-slate-600 leading-relaxed max-w-sm mx-auto">
                  {message}
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/login"
                  className="w-full py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Return to Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <AuthCallbackContent />
    </Suspense>
  );
}
