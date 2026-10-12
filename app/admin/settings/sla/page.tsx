'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Clock,
  ShieldCheck,
  Plus,
  CheckCircle2,
  X,
  AlertTriangle,
  Lock,
  ArrowLeft,
  Settings,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { SlaPolicy, DEFAULT_SLA_POLICIES } from '@/types/sla';
import { useAdminAuth } from '@/lib/auth/AdminAuthContext';

export default function AdminSlaSettingsPage() {
  const { adminUser } = useAdminAuth();
  const [policies, setPolicies] = useState<SlaPolicy[]>([]);
  const [loading, setLoading] = useState(true);

  // New/Edit Policy Modal
  const [showModal, setShowModal] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState<SlaPolicy | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [vertical, setVertical] = useState<'all' | 'real-estate' | 'ivf'>('all');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');
  const [firstResponseMinutes, setFirstResponseMinutes] = useState(60);
  const [followUpHours, setFollowUpHours] = useState(24);
  const [visitResponseHours, setVisitResponseHours] = useState(12);
  const [consultationResponseHours, setConsultationResponseHours] = useState(12);
  const [active, setActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isAdmin = adminUser?.role === 'admin' || adminUser?.role === 'superAdmin';

  const loadPolicies = async () => {
    try {
      const list = await DataService.getSlaPolicies();
      setPolicies(list);
    } catch (err) {
      console.error('Failed to load SLA policies:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPolicies();
  }, []);

  const openCreateModal = () => {
    setEditingPolicy(null);
    setName('');
    setVertical('all');
    setPriority('medium');
    setFirstResponseMinutes(60);
    setFollowUpHours(24);
    setVisitResponseHours(12);
    setConsultationResponseHours(12);
    setActive(true);
    setShowModal(true);
  };

  const openEditModal = (p: SlaPolicy) => {
    setEditingPolicy(p);
    setName(p.name);
    setVertical(p.vertical);
    setPriority(p.priority as any);
    setFirstResponseMinutes(p.firstResponseMinutes);
    setFollowUpHours(p.followUpHours);
    setVisitResponseHours(p.visitResponseHours || 12);
    setConsultationResponseHours(p.consultationResponseHours || 12);
    setActive(p.active);
    setShowModal(true);
  };

  const handleSavePolicy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) {
      alert('Only Administrators can configure SLA policies.');
      return;
    }
    setIsSubmitting(true);
    try {
      if (editingPolicy) {
        await DataService.updateSlaPolicy(
          editingPolicy.id,
          {
            name,
            vertical,
            priority,
            firstResponseMinutes: Number(firstResponseMinutes),
            followUpHours: Number(followUpHours),
            visitResponseHours: Number(visitResponseHours),
            consultationResponseHours: Number(consultationResponseHours),
            active,
          },
          adminUser?.name || 'admin'
        );
      } else {
        await DataService.createSlaPolicy(
          {
            name,
            vertical,
            priority,
            firstResponseMinutes: Number(firstResponseMinutes),
            followUpHours: Number(followUpHours),
            visitResponseHours: Number(visitResponseHours),
            consultationResponseHours: Number(consultationResponseHours),
            active,
          },
          adminUser?.name || 'admin'
        );
      }
      setShowModal(false);
      await loadPolicies();
    } catch (err) {
      console.error('Failed to save SLA policy:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleActive = async (p: SlaPolicy) => {
    if (!isAdmin) return;
    try {
      await DataService.updateSlaPolicy(p.id, { active: !p.active }, adminUser?.name || 'admin');
      await loadPolicies();
    } catch (err) {
      console.error('Failed to toggle active status:', err);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <Link href="/admin/operations/sla" className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to SLA Dashboard</span>
            </Link>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 mt-2">
            SLA Policy Configuration
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Configure response windows, follow-up deadlines, and priority multipliers (Admin Role Required).
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={openCreateModal}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>New SLA Policy</span>
          </button>
        )}
      </div>

      {!isAdmin && (
        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex items-center gap-3 text-xs text-amber-800">
          <Lock className="w-4 h-4 shrink-0 text-amber-600" />
          <span>You have read-only access to SLA configuration. Only administrators can create or edit policies.</span>
        </div>
      )}

      {/* Policies List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {policies.map((p) => (
          <div
            key={p.id}
            className={`p-5 rounded-2xl border transition-all ${
              p.active ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-50 border-slate-200/80 opacity-70'
            }`}
          >
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {p.vertical.toUpperCase()} • Priority: {p.priority.toUpperCase()}
                </span>
                <h3 className="font-bold text-base text-slate-900 mt-0.5">{p.name}</h3>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  p.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                }`}
              >
                {p.active ? 'Active' : 'Inactive'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 py-3 text-xs">
              <div className="p-2.5 bg-slate-50 rounded-xl">
                <div className="text-[10px] text-slate-400 font-semibold uppercase">First Response</div>
                <div className="text-base font-bold text-slate-900 mt-0.5">
                  {p.firstResponseMinutes < 60 ? `${p.firstResponseMinutes} mins` : `${p.firstResponseMinutes / 60} hours`}
                </div>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl">
                <div className="text-[10px] text-slate-400 font-semibold uppercase">Follow-up Window</div>
                <div className="text-base font-bold text-slate-900 mt-0.5">{p.followUpHours} hours</div>
              </div>
            </div>

            {isAdmin && (
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  onClick={() => handleToggleActive(p)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  {p.active ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => openEditModal(p)}
                  className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-bold text-slate-700"
                >
                  Edit Policy
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSavePolicy} className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">
                {editingPolicy ? 'Edit SLA Policy' : 'Create SLA Policy'}
              </h3>
              <button type="button" onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Policy Name</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="High Priority Urgent Response"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Vertical</label>
                <select
                  value={vertical}
                  onChange={(e) => setVertical(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="all">All Verticals</option>
                  <option value="real-estate">Real Estate</option>
                  <option value="ivf">IVF & Fertility</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                  1st Response (Mins)
                </label>
                <input
                  required
                  type="number"
                  min="5"
                  value={firstResponseMinutes}
                  onChange={(e) => setFirstResponseMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-600 mb-1">
                  Follow-up (Hours)
                </label>
                <input
                  required
                  type="number"
                  min="1"
                  value={followUpHours}
                  onChange={(e) => setFollowUpHours(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="activePolicy"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600"
              />
              <label htmlFor="activePolicy" className="text-xs font-semibold text-slate-700">
                Active Policy
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold"
              >
                {isSubmitting ? 'Saving...' : 'Save Policy'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
