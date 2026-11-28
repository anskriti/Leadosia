'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FileText, Download, ArrowLeft } from 'lucide-react';
import { LegalService } from '@/lib/firebase/legal';
import { LegalDocument } from '@/types/legal';
import SanitizedMarkdown from '@/components/legal/SanitizedMarkdown';

export default function PrivacyPolicyPage() {
  const [doc, setDoc] = useState<LegalDocument | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const approved = await LegalService.getLatestApprovedDocument('privacy-policy');
        setDoc(approved);
      } catch (err) {
        console.error('Failed to load privacy policy:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8 text-slate-800">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return Home</span>
          </Link>
          <span className="text-slate-300">•</span>
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-heading">
            Privacy &amp; Data Protection
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-navy-900 tracking-tight">
          Privacy Policy
        </h1>

        {doc && (
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-2">
            <span>Version {doc.version}</span>
            <span>•</span>
            <span>Effective Date: {doc.effectiveDate}</span>
            {doc.pdfUrl && (
              <>
                <span>•</span>
                <a
                  href={doc.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-blue-600 hover:underline font-semibold"
                >
                  <Download className="w-3 h-3" />
                  <span>Download Official Copy</span>
                </a>
              </>
            )}
          </div>
        )}
      </div>

      {/* Content Area */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
          <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <span>Loading privacy policy...</span>
        </div>
      ) : !doc ? (
        <div className="p-10 rounded-3xl bg-slate-50 border border-slate-200 text-center space-y-3">
          <FileText className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold font-heading text-slate-800">
            This document will be available soon.
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Our compliance desk and data privacy counsel are currently finalizing this document. Please check back shortly or reach out to privacy@leadosia.com with specific data inquiries.
          </p>
        </div>
      ) : (
        <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-soft-xs">
          <SanitizedMarkdown content={doc.content} />
        </div>
      )}
    </div>
  );
}
