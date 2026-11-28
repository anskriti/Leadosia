'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  Eye,
  Edit3,
  ExternalLink,
  History,
  Save,
  Check,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import { LegalService } from '@/lib/firebase/legal';
import { LegalDocument, LegalDocumentType, LegalDocumentStatus } from '@/types/legal';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';
import SanitizedMarkdown from '@/components/legal/SanitizedMarkdown';

const DOCUMENT_TYPES: { id: LegalDocumentType; title: string; publicRoute: string }[] = [
  { id: 'terms-of-service', title: 'Terms of Service', publicRoute: '/terms' },
  { id: 'privacy-policy', title: 'Privacy Policy', publicRoute: '/privacy-policy' },
  { id: 'broker-agreement', title: 'Broker Co-Broking Agreement', publicRoute: '/onboarding' },
  { id: 'disclaimer', title: 'Marketplace & Legal Disclaimer', publicRoute: '/disclaimer' },
  { id: 'cookie-policy', title: 'Cookie Policy', publicRoute: '/cookie-policy' },
];

export default function AdminLegalDocumentsPage() {
  const { adminUser } = useAdminAuth();
  const [documents, setDocuments] = useState<LegalDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<LegalDocumentType>('terms-of-service');

  // Active document being viewed or edited
  const [activeDoc, setActiveDoc] = useState<LegalDocument | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [previewMode, setPreviewMode] = useState<'split' | 'preview' | 'raw'>('split');

  // Form edit state
  const [editVersion, setEditVersion] = useState('');
  const [editEffectiveDate, setEditEffectiveDate] = useState('');
  const [editStatus, setEditStatus] = useState<LegalDocumentStatus>('draft');
  const [editContent, setEditContent] = useState('');
  const [editPdfUrl, setEditPdfUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  useEffect(() => {
    loadDocuments();
  }, []);

  async function loadDocuments() {
    setLoading(true);
    try {
      const allDocs = await LegalService.getAllLegalDocuments();
      setDocuments(allDocs);

      // Select first document of the currently selected type
      const docsForType = allDocs.filter((d) => d.documentType === selectedType);
      if (docsForType.length > 0) {
        // Pick latest approved, or latest draft
        const latest = [...docsForType].sort(
          (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        )[0];
        selectDoc(latest);
      } else {
        setActiveDoc(null);
        setIsEditing(false);
      }
    } catch (err) {
      console.error('Failed to load legal documents:', err);
    } finally {
      setLoading(false);
    }
  }

  const selectDoc = (doc: LegalDocument) => {
    setActiveDoc(doc);
    setEditVersion(doc.version);
    setEditEffectiveDate(doc.effectiveDate);
    setEditStatus(doc.status);
    setEditContent(doc.content);
    setEditPdfUrl(doc.pdfUrl || '');
    setIsEditing(false);
    setSaveSuccessMsg('');
  };

  const handleTypeChange = (type: LegalDocumentType) => {
    setSelectedType(type);
    const docsForType = documents.filter((d) => d.documentType === type);
    if (docsForType.length > 0) {
      const latest = [...docsForType].sort(
        (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      )[0];
      selectDoc(latest);
    } else {
      setActiveDoc(null);
      setIsEditing(false);
    }
  };

  const handleCreateNewVersion = () => {
    if (!activeDoc) return;
    const currentVersionNum = parseFloat(activeDoc.version) || 1.0;
    const nextVersion = (currentVersionNum + 0.1).toFixed(1);

    setActiveDoc(null);
    setEditVersion(nextVersion);
    setEditEffectiveDate(new Date().toISOString().split('T')[0]);
    setEditStatus('draft');
    setEditContent(
      `<!-- LEGAL-REVIEW: Draft revision v${nextVersion} awaiting legal review -->\n` +
        activeDoc.content.replace(/<!--[\s\S]*?-->\n?/, '')
    );
    setEditPdfUrl('');
    setIsEditing(true);
    setSaveSuccessMsg('');
  };

  const handleSave = async (statusOverride?: LegalDocumentStatus) => {
    if (!editVersion.trim()) {
      alert('Please specify a document version (e.g. 1.0, 1.1)');
      return;
    }
    if (!editEffectiveDate.trim()) {
      alert('Please specify an effective date (YYYY-MM-DD)');
      return;
    }

    setIsSaving(true);
    setSaveSuccessMsg('');

    try {
      const statusToSave = statusOverride || editStatus;
      const docTypeInfo = DOCUMENT_TYPES.find((t) => t.id === selectedType);
      const title = docTypeInfo?.title || 'Legal Document';

      const saved = await LegalService.saveLegalDocument({
        id: activeDoc && activeDoc.version === editVersion ? activeDoc.id : undefined,
        documentType: selectedType,
        title,
        version: editVersion.trim(),
        effectiveDate: editEffectiveDate.trim(),
        status: statusToSave,
        content: editContent,
        pdfUrl: editPdfUrl.trim() || undefined,
        updatedBy: adminUser?.name || adminUser?.email || 'Admin',
      });

      setSaveSuccessMsg(
        statusToSave === 'approved'
          ? `Version ${saved.version} published as APPROVED. It is now live on public routes.`
          : `Version ${saved.version} saved as DRAFT.`
      );

      await loadDocuments();
      selectDoc(saved);
    } catch (err: any) {
      alert(`Could not save legal document: ${err?.message || 'Unknown error'}`);
    } finally {
      setIsSaving(false);
    }
  };

  const typeVersions = documents.filter((d) => d.documentType === selectedType);
  typeVersions.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  const approvedVersion = typeVersions.find((d) => d.status === 'approved');
  const activeTypeInfo = DOCUMENT_TYPES.find((t) => t.id === selectedType);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <FileText className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
              Legal Documents &amp; Compliance Center
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Maintain formal Terms of Service, Privacy Policy, Broker Co-Broking Agreement, Disclaimers, and Cookie Policy. Only APPROVED versions are exposed to the public.
          </p>
        </div>

        {activeTypeInfo && (
          <div className="flex items-center gap-2">
            <Link
              href={activeTypeInfo.publicRoute}
              target="_blank"
              className="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold font-heading transition-colors flex items-center gap-1.5"
            >
              <span>View Public Page ({activeTypeInfo.publicRoute})</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </Link>
          </div>
        )}
      </div>

      {/* Document Type Selector Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {DOCUMENT_TYPES.map((type) => {
          const isSelected = selectedType === type.id;
          const hasApproved = documents.some((d) => d.documentType === type.id && d.status === 'approved');

          return (
            <button
              key={type.id}
              onClick={() => handleTypeChange(type.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-soft-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{type.title}</span>
              {hasApproved ? (
                <span
                  className={`w-2 h-2 rounded-full ${
                    isSelected ? 'bg-white' : 'bg-emerald-500'
                  }`}
                  title="Approved version live"
                />
              ) : (
                <span
                  className={`w-2 h-2 rounded-full ${
                    isSelected ? 'bg-amber-200' : 'bg-amber-500'
                  }`}
                  title="Draft only (Not live to public)"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Workspace: Left = Versions List, Right = Editor / Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column: Version History */}
        <div className="lg:col-span-1 space-y-4">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-bold font-heading text-xs text-slate-900">
                <History className="w-4 h-4 text-blue-600" />
                <span>Version History</span>
              </div>
              <button
                type="button"
                onClick={handleCreateNewVersion}
                className="px-2 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-[11px] font-bold transition-colors flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                <span>New Revision</span>
              </button>
            </div>

            {loading ? (
              <div className="py-6 text-center text-xs text-slate-400">Loading versions...</div>
            ) : typeVersions.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-400">No versions yet.</div>
            ) : (
              <div className="space-y-2">
                {typeVersions.map((vDoc) => {
                  const isActive = activeDoc?.id === vDoc.id;
                  const isApproved = vDoc.status === 'approved';

                  return (
                    <div
                      key={vDoc.id}
                      onClick={() => selectDoc(vDoc)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'border-blue-500 bg-blue-50/50 shadow-soft-xs'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900">v{vDoc.version}</span>
                        <span
                          className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            isApproved
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {vDoc.status}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-between">
                        <span>Eff: {vDoc.effectiveDate}</span>
                        <span>{new Date(vDoc.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Public Exposure Status Box */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block font-heading">
              Public Accessibility Safeguard
            </span>
            {approvedVersion ? (
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-700 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Version {approvedVersion.version} Live</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Public visitors viewing this policy will see the approved markdown content of v{approvedVersion.version}.
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-amber-700 font-bold">
                  <AlertTriangle className="w-4 h-4" />
                  <span>No Approved Version Live</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">
                  Public routes will display: <em>&quot;This document will be available soon.&quot;</em> until an administrator approves a revision.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Editor & Live Preview */}
        <div className="lg:col-span-3 space-y-4">
          {saveSuccessMsg && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{saveSuccessMsg}</span>
            </div>
          )}

          {/* Document Action Toolbar */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-xs flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div>
                <span className="text-xs font-bold font-heading text-slate-900 block">
                  {activeTypeInfo?.title}
                </span>
                <span className="text-[11px] text-slate-400">
                  {isEditing ? `Editing Revision v${editVersion}` : `Viewing v${editVersion || '1.0'}`}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {/* Preview mode toggle */}
              <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setPreviewMode('split')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                    previewMode === 'split' ? 'bg-white shadow-2xs text-blue-600' : 'text-slate-600'
                  }`}
                >
                  Split
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('preview')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                    previewMode === 'preview' ? 'bg-white shadow-2xs text-blue-600' : 'text-slate-600'
                  }`}
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('raw')}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                    previewMode === 'raw' ? 'bg-white shadow-2xs text-blue-600' : 'text-slate-600'
                  }`}
                >
                  Markdown
                </button>
              </div>

              {!isEditing ? (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Document</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleSave('draft')}
                    className="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors disabled:opacity-50"
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleSave('approved')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-soft-xs disabled:opacity-50 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Publish as Approved</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Meta Fields (Version, Date, Status, PDF URL) */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-xs space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Version Number
                </label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={editVersion}
                  onChange={(e) => setEditVersion(e.target.value)}
                  placeholder="e.g. 1.0"
                  className="w-full px-3 py-1.5 rounded-xl border border-slate-200 font-mono text-xs focus:outline-none focus:border-blue-500 disabled:bg-slate-50 disabled:text-slate-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Effective Date
                </label>
                <input
                  type="date"
                  disabled={!isEditing}
                  value={editEffectiveDate}
                  onChange={(e) => setEditEffectiveDate(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-blue-500 disabled:bg-slate-50 disabled:text-slate-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  Status
                </label>
                <select
                  disabled={!isEditing}
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as LegalDocumentStatus)}
                  className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold focus:outline-none focus:border-blue-500 disabled:bg-slate-50 disabled:text-slate-500 bg-white"
                >
                  <option value="draft">Draft (Private to Admin)</option>
                  <option value="approved">Approved (Live to Public)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                  PDF / Download URL (Optional)
                </label>
                <input
                  type="url"
                  disabled={!isEditing}
                  value={editPdfUrl}
                  onChange={(e) => setEditPdfUrl(e.target.value)}
                  placeholder="https://.../agreement.pdf"
                  className="w-full px-3 py-1.5 rounded-xl border border-slate-200 font-mono text-xs focus:outline-none focus:border-blue-500 disabled:bg-slate-50 disabled:text-slate-500"
                />
              </div>
            </div>

            {/* Legal Review Warning for Drafts */}
            {editStatus === 'draft' && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>
                  <strong>Draft Revision:</strong> Marked with <code>&lt;!-- LEGAL-REVIEW --&gt;</code>. This text is concealed from public visitors until approved by counsel and published.
                </span>
              </div>
            )}
          </div>

          {/* Editor and Preview Area */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-soft-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 min-h-[500px]">
              {/* Raw Markdown Editor */}
              {(previewMode === 'split' || previewMode === 'raw') && (
                <div className={`p-4 flex flex-col ${previewMode === 'raw' ? 'md:col-span-2' : ''}`}>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2 font-heading">
                    Markdown Source
                  </span>
                  <textarea
                    disabled={!isEditing}
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    placeholder="# Document Title\n\nContent in markdown format..."
                    className="flex-1 w-full p-3 font-mono text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-blue-500 leading-relaxed resize-y min-h-[450px] disabled:bg-slate-50 disabled:text-slate-600"
                  />
                </div>
              )}

              {/* Live Rendered Preview */}
              {(previewMode === 'split' || previewMode === 'preview') && (
                <div className={`p-6 bg-slate-50/50 flex flex-col overflow-y-auto ${previewMode === 'preview' ? 'md:col-span-2' : ''}`}>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                      Live Rendered Preview (Sanitized)
                    </span>
                    <span className="text-[10px] text-slate-400">Zero Raw HTML Injection</span>
                  </div>

                  <div className="flex-1 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs">
                    <SanitizedMarkdown content={editContent} />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
