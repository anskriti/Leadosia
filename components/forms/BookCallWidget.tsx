'use client';

import React, { useState, useEffect } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  Globe,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { DataService } from '@/lib/firebase/firestore';
import { fireSubmissionConfetti } from '@/lib/utils/confetti';
import {
  APPOINTMENT_TIME_SLOTS,
  DEFAULT_APPOINTMENT_TIMEZONE,
  getAvailableBusinessDates,
  getFirstAvailableSlot,
  isTimeSlotPassed,
  formatAppointmentDateLabel,
  AvailableDateItem,
} from '@/lib/utils/appointmentValidation';

export default function BookCallWidget() {
  const [availableDates, setAvailableDates] = useState<AvailableDateItem[]>(() => getAvailableBusinessDates());
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const dates = getAvailableBusinessDates();
    return getFirstAvailableSlot(dates).date;
  });
  const [selectedTime, setSelectedTime] = useState<string>(() => {
    const dates = getAvailableBusinessDates();
    return getFirstAvailableSlot(dates).timeSlot;
  });
  const [timezone, setTimezone] = useState<string>(DEFAULT_APPOINTMENT_TIMEZONE);
  const [validationError, setValidationError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [monthlyAdSpend, setMonthlyAdSpend] = useState('$5,000 - $15,000');
  const [primaryGoal, setPrimaryGoal] = useState('Scale Qualified Lead Volume');
  const [notes, setNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  // Keep available dates fresh at runtime
  useEffect(() => {
    const freshDates = getAvailableBusinessDates();
    setAvailableDates(freshDates);
    if (isTimeSlotPassed(selectedDate, selectedTime)) {
      const valid = getFirstAvailableSlot(freshDates);
      setSelectedDate(valid.date);
      setSelectedTime(valid.timeSlot);
    }
  }, []);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!name || !email || !phone) return;

    // Runtime validation: verify slot is in the future
    if (isTimeSlotPassed(selectedDate, selectedTime)) {
      setValidationError('This time slot has already passed. Please choose a future time.');
      return;
    }

    setIsSubmitting(true);
    try {
      await DataService.createAppointment({
        name,
        email,
        phone,
        company,
        website,
        monthlyAdSpend,
        primaryGoal,
        date: selectedDate,
        timeSlot: selectedTime,
        timezone,
        notes,
      });

      fireSubmissionConfetti();
      setIsBooked(true);
    } catch (err: any) {
      console.error('Booking failed', err);
      setValidationError(
        err?.message || 'This time slot has already passed. Please choose a future time.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isBooked) {
    const isPast = isTimeSlotPassed(selectedDate, selectedTime);
    if (isPast) {
      return (
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-soft-lg border border-amber-200 text-center max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold uppercase tracking-wider mb-2">
            Session In Past
          </span>
          <h3 className="text-2xl md:text-3xl font-bold font-heading text-slate-900 mb-2">
            This Time Slot Has Already Passed
          </h3>
          <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
            The session for{' '}
            <span className="font-semibold text-slate-900">
              {formatAppointmentDateLabel(selectedDate, selectedTime)} ({selectedTime})
            </span>{' '}
            has already passed and cannot be confirmed as an upcoming session. Please select an upcoming slot.
          </p>

          <button
            onClick={() => {
              setIsBooked(false);
              const freshDates = getAvailableBusinessDates();
              setAvailableDates(freshDates);
              const slot = getFirstAvailableSlot(freshDates);
              setSelectedDate(slot.date);
              setSelectedTime(slot.timeSlot);
              setValidationError(null);
            }}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors shadow-sm"
          >
            Select a Future Slot →
          </button>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-soft-lg border border-emerald-100 text-center max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-300">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
          Strategy Call Confirmed
        </span>
        <h3 className="text-2xl md:text-3xl font-bold font-heading text-slate-900 mb-2">
          You're All Set, {name.split(' ')[0]}!
        </h3>
        <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
          A calendar invite and preparation agenda have been emailed to <span className="font-semibold text-slate-900">{email}</span>.
        </p>

        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left mb-6 max-w-md mx-auto space-y-2 text-xs">
          <div className="flex items-center gap-2 text-slate-700">
            <CalendarIcon className="w-4 h-4 text-blue-600" />
            <span className="font-semibold">
              {formatAppointmentDateLabel(selectedDate, selectedTime)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <Clock className="w-4 h-4 text-blue-600" />
            <span className="font-semibold">{selectedTime}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <Globe className="w-4 h-4 text-blue-600" />
            <span>Timezone: {timezone}</span>
          </div>
        </div>

        <button
          onClick={() => {
            setIsBooked(false);
            const freshDates = getAvailableBusinessDates();
            setAvailableDates(freshDates);
            const slot = getFirstAvailableSlot(freshDates);
            setSelectedDate(slot.date);
            setSelectedTime(slot.timeSlot);
            setValidationError(null);
          }}
          className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
        >
          Book another slot or edit details →
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-soft-lg border border-slate-200 overflow-hidden text-slate-900">
      <div className="p-6 md:p-8 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 text-white border-b border-navy-700">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 text-xs font-semibold w-fit mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Live Scheduling Engine
        </div>
        <h3 className="text-2xl font-bold font-heading">Book a 45-Minute Growth Strategy Call</h3>
        <p className="text-slate-300 text-sm mt-1">
          Pick your preferred date, time slot, and tell us about your current customer acquisition objectives.
        </p>
      </div>

      <form onSubmit={handleBooking} className="p-6 md:p-8 space-y-6">
        {/* Step 1: Select Date & Time */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            1. Select Session Date
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {availableDates.map((item) => {
              const isDisabled = item.isPast || !item.hasAvailableSlots;
              return (
                <button
                  key={item.date}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => {
                    if (isDisabled) return;
                    setSelectedDate(item.date);
                    setValidationError(null);
                    if (isTimeSlotPassed(item.date, selectedTime)) {
                      const firstSlot = APPOINTMENT_TIME_SLOTS.find(
                        (s) => !isTimeSlotPassed(item.date, s)
                      );
                      if (firstSlot) setSelectedTime(firstSlot);
                    }
                  }}
                  className={`py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all text-center ${
                    selectedDate === item.date
                      ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                      : isDisabled
                      ? 'border-slate-100 text-slate-300 bg-slate-50/60 cursor-not-allowed'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span className={isDisabled ? 'line-through opacity-60' : ''}>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              2. Select Available Slot
            </label>
            <div className="grid grid-cols-1 gap-2">
              {APPOINTMENT_TIME_SLOTS.map((slot) => {
                const isSlotPassed = isTimeSlotPassed(selectedDate, slot);
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isSlotPassed}
                    onClick={() => {
                      if (isSlotPassed) return;
                      setSelectedTime(slot);
                      setValidationError(null);
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-medium text-left transition-all flex items-center justify-between ${
                      isSlotPassed
                        ? 'border-slate-100 bg-slate-50/70 text-slate-300 cursor-not-allowed opacity-60'
                        : selectedTime === slot
                        ? 'bg-blue-50 border-blue-600 text-blue-700 font-bold'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Clock className={`w-3.5 h-3.5 ${isSlotPassed ? 'text-slate-300' : 'text-blue-500'}`} />
                      <span className={isSlotPassed ? 'line-through' : ''}>{slot}</span>
                      {isSlotPassed && (
                        <span className="text-[10px] font-normal text-slate-400 italic">
                          (Passed)
                        </span>
                      )}
                    </span>
                    {selectedTime === slot && !isSlotPassed && (
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              3. Timezone
            </label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500 mb-4"
            >
              <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST - GMT+5:30)</option>
              <option value="America/New_York (EST)">America/New York (EST - GMT-5)</option>
              <option value="America/Los_Angeles (PST)">America/Los Angeles (PST - GMT-8)</option>
              <option value="Europe/London (GMT)">Europe/London (GMT)</option>
              <option value="Asia/Singapore (SGT)">Asia/Singapore (SGT - GMT+8)</option>
              <option value="Australia/Sydney (AEST)">Australia/Sydney (AEST - GMT+10)</option>
            </select>

            <div className="p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs text-blue-900 leading-relaxed">
              <span className="font-bold block mb-1">What to expect:</span>
              • Forensic teardown of your current CAC and ad funnels.
              <br />• 0–100 lead qualification roadmap tailored to your industry.
              <br />• Guaranteed confidential review with zero sales pressure.
            </div>
          </div>
        </div>

        {/* Step 2: Qualification Details */}
        <div className="pt-4 border-t border-slate-200 space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
            4. Your Business & Contact Info
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sanjay Mukherjee"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Corporate Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. sanjay@company.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Direct Phone / WhatsApp <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98300 98765"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Company Name & Website
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Apex Global / apexglobal.in"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Current Monthly Ad Spend
              </label>
              <select
                value={monthlyAdSpend}
                onChange={(e) => setMonthlyAdSpend(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              >
                <option value="Under $3,000 / mo (or ₹2.5L)">Under $3,000 / mo (or ₹2.5L)</option>
                <option value="$3,000 - $10,000 / mo (or ₹2.5L - ₹8L)">$3,000 - $10,000 / mo (or ₹2.5L - ₹8L)</option>
                <option value="$10,000 - $30,000 / mo (or ₹8L - ₹25L)">$10,000 - $30,000 / mo (or ₹8L - ₹25L)</option>
                <option value="$30,000+ / mo (or ₹25L+)">$30,000+ / mo (or ₹25L+)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Primary Growth Objective
              </label>
              <select
                value={primaryGoal}
                onChange={(e) => setPrimaryGoal(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
              >
                <option value="Scale Qualified Lead Volume">Scale Qualified Lead Volume</option>
                <option value="Cut Down Junk Leads / Improve Lead Quality">Cut Down Junk Leads & Tyre-Kickers</option>
                <option value="Lower High Customer Acquisition Cost (CAC)">Lower High CAC / Improve ROAS</option>
                <option value="Re-engineer Landing Pages & CRO">Re-engineer Landing Pages & CRO</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Any context on your current marketing challenges? (Optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Currently getting 200 leads from FB but our sales reps say 80% don't pick up..."
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {validationError && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-3 animate-in fade-in duration-200">
            <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span className="font-semibold">{validationError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-navy-900 via-blue-600 to-blue-500 hover:opacity-95 text-white font-heading font-bold text-sm shadow-md hover:shadow-glow-blue btn-interactive btn-gleam transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isSubmitting ? (
            'Holding Calendar Slot...'
          ) : (
            <>
              <span>Confirm Strategy Call Booking</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Calendar holds are confirmed instantly with calendar invite and video link.</span>
        </div>
      </form>
    </div>
  );
}
