'use client';

import React, { useState, useEffect } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Building2,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Appointment } from '@/types/appointment';

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    async function load() {
      const data = await DataService.getAppointments();
      setAppointments(data);
    }
    load();
  }, []);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
          Appointment & Booking Management
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Review booked 45-minute growth strategy calls and client site visit / clinical consultation holds.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {appointments.map((appt) => (
          <div
            key={appt.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold text-[10px] uppercase">
                  {appt.status}
                </span>
                <span className="text-[11px] text-slate-400 font-mono">
                  ID: {appt.id}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold font-heading text-slate-900">
                  {appt.name}
                </h3>
                {appt.company && (
                  <div className="text-xs text-slate-500 font-medium">{appt.company}</div>
                )}
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1 text-xs text-slate-700">
                <div className="flex items-center gap-2 font-bold text-blue-600">
                  <CalendarIcon className="w-3.5 h-3.5" />
                  <span>{appt.date}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{appt.timeSlot} ({appt.timezone})</span>
                </div>
              </div>

              <div className="space-y-1 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{appt.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{appt.phone}</span>
                </div>
              </div>

              {appt.primaryGoal && (
                <div className="pt-2 border-t border-slate-100 text-xs">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold">Goal</span>
                  <span className="font-semibold text-slate-800">{appt.primaryGoal}</span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 text-[11px]">Assigned: {appt.assignedTo}</span>
              <button className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 font-semibold text-xs transition-colors">
                Reschedule
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
