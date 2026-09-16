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
  Trash2,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { Appointment } from '@/types/appointment';
import { isTimeSlotPassed } from '@/lib/utils/appointmentValidation';

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    loadAppointments();
  }, []);

  async function loadAppointments() {
    const data = await DataService.getAppointments();
    setAppointments(data);
  }

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove appointment for ${name}?`)) return;
    try {
      await DataService.deleteAppointment(id);
      await loadAppointments();
    } catch (err: any) {
      alert(`Could not delete appointment: ${err?.message || 'Unknown error'}`);
    }
  };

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

      {appointments.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-soft-sm">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CalendarIcon className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 mb-1">No appointments booked yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            When visitors schedule a 45-minute growth strategy session from the public website, their bookings will appear here in real time.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {appointments.map((appt) => {
            const isPast = isTimeSlotPassed(appt.date, appt.timeSlot);
            return (
              <div
                key={appt.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft-sm space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase ${
                        isPast
                          ? 'bg-slate-100 text-slate-600'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {isPast ? (appt.status === 'completed' ? 'Completed' : 'Past Booking') : appt.status}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-400 font-mono">
                        ID: {appt.id}
                      </span>
                      <button
                        onClick={() => handleDelete(appt.id, appt.name)}
                        className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Delete Appointment"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold font-heading text-slate-900">
                      {appt.name}
                    </h3>
                    {appt.company && (
                      <div className="text-xs text-slate-500 font-medium">{appt.company}</div>
                    )}
                  </div>

                  <div
                    className={`p-3 rounded-xl border space-y-1 text-xs ${
                      isPast
                        ? 'bg-slate-50 border-slate-200 text-slate-600'
                        : 'bg-blue-50/50 border-blue-100 text-slate-700'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-2 font-bold ${
                        isPast ? 'text-slate-600' : 'text-blue-600'
                      }`}
                    >
                      <CalendarIcon className="w-3.5 h-3.5" />
                      <span>{appt.date}</span>
                      {isPast && (
                        <span className="text-[10px] font-normal text-slate-400 italic">
                          (Past Date)
                        </span>
                      )}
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
                  {appt.assignedTo ? (
                    <span className="text-slate-400 text-[11px]">Assigned: {appt.assignedTo}</span>
                  ) : (
                    <span className="text-slate-400 text-[11px]">Unassigned</span>
                  )}
                  {isPast ? (
                    <span className="text-slate-400 text-[11px] font-medium italic">
                      Historical Record
                    </span>
                  ) : (
                    <span className="text-emerald-600 text-[11px] font-semibold">
                      Confirmed Future Slot
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

