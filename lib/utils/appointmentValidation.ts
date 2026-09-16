/**
 * Appointment Date & Time Validation Utilities
 * Operates dynamically at runtime using Asia/Kolkata (IST) timezone.
 */

export const APPOINTMENT_TIME_SLOTS = [
  '10:00 AM - 10:45 AM',
  '11:00 AM - 11:45 AM',
  '02:00 PM - 02:45 PM',
  '03:30 PM - 04:15 PM',
  '05:00 PM - 05:45 PM',
] as const;

export const DEFAULT_APPOINTMENT_TIMEZONE = 'Asia/Kolkata (IST)';

/**
 * Returns today's date formatted as YYYY-MM-DD in Asia/Kolkata timezone.
 */
export function getTodayDateIST(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
}

/**
 * Parses a 12-hour time slot string (e.g. "11:00 AM - 11:45 AM" or "11:00 AM")
 * combined with a date string (e.g. "2026-09-15" or "Mon, Sep 14") in IST (UTC+05:30)
 * into an exact Date object for the start of the slot.
 */
export function getSlotStartDateTime(dateStr: string, timeSlotStr: string): Date | null {
  if (!dateStr || !timeSlotStr) return null;
  const match = timeSlotStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return null;

  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3].toUpperCase();

  if (period === 'PM' && hours < 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  const pad = (n: number) => String(n).padStart(2, '0');
  const trimmed = dateStr.trim();

  // If dateStr is ISO formatted YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const isoString = `${trimmed}T${pad(hours)}:${pad(minutes)}:00+05:30`;
    const parsed = new Date(isoString);
    return isNaN(parsed.getTime()) ? null : parsed;
  }

  // If dateStr has no 4-digit year (e.g. "Mon, Sep 14")
  let normalizedDate = trimmed;
  if (!/\b\d{4}\b/.test(normalizedDate)) {
    const currentYear = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
    }).format(new Date());
    normalizedDate = `${normalizedDate}, ${currentYear}`;
  }

  const parsed = new Date(`${normalizedDate} ${match[1]}:${match[2]} ${period} GMT+0530`);
  return isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Checks whether a given appointment date and time slot has already started or passed.
 * Also returns true if the current time is inside the slot.
 */
export function isTimeSlotPassed(dateStr: string, timeSlotStr: string): boolean {
  if (!dateStr || !timeSlotStr) return true;

  const slotStart = getSlotStartDateTime(dateStr, timeSlotStr);
  if (!slotStart) return true;

  // A slot is unavailable/passed if its start time has arrived or already passed
  return slotStart.getTime() <= Date.now();
}

/**
 * Checks if a given date is strictly before today in IST.
 */
export function isDateInPast(dateStr: string): boolean {
  if (!dateStr) return true;
  const trimmed = dateStr.trim();
  const todayIST = getTodayDateIST();

  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return trimmed < todayIST;
  }

  let normalizedDate = trimmed;
  if (!/\b\d{4}\b/.test(normalizedDate)) {
    const currentYear = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
    }).format(new Date());
    normalizedDate = `${normalizedDate}, ${currentYear}`;
  }

  const endOfDay = new Date(`${normalizedDate} 23:59:59 GMT+0530`);
  if (isNaN(endOfDay.getTime())) return true;
  return endOfDay.getTime() < Date.now();
}

export interface AvailableDateItem {
  date: string;
  label: string;
  isPast: boolean;
  hasAvailableSlots: boolean;
}

/**
 * Dynamically generates the next `count` business dates (Mon-Fri) starting from the current date.
 * Does NOT hardcode any date.
 */
export function getAvailableBusinessDates(count = 7): AvailableDateItem[] {
  const result: AvailableDateItem[] = [];
  const now = new Date();
  const todayIST = getTodayDateIST();

  let currentOffset = 0;
  while (result.length < count) {
    const candidate = new Date(now.getTime() + currentOffset * 24 * 60 * 60 * 1000);
    const dateStr = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(candidate);

    const weekdayStr = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Asia/Kolkata' }).format(candidate);
    const isWeekend = weekdayStr === 'Sat' || weekdayStr === 'Sun';

    if (!isWeekend) {
      const isPast = dateStr < todayIST;
      const hasAvailableSlots = !isPast && APPOINTMENT_TIME_SLOTS.some(
        (slot) => !isTimeSlotPassed(dateStr, slot)
      );

      const label = new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        timeZone: 'Asia/Kolkata',
      }).format(candidate);

      if (!result.some((r) => r.date === dateStr)) {
        result.push({
          date: dateStr,
          label,
          isPast,
          hasAvailableSlots,
        });
      }
    }
    currentOffset++;
    if (currentOffset > 60) break;
  }

  return result;
}

/**
 * Finds the first valid future date and time slot.
 */
export function getFirstAvailableSlot(availableDates?: AvailableDateItem[]): { date: string; timeSlot: string } {
  const dates = availableDates && availableDates.length > 0 ? availableDates : getAvailableBusinessDates();

  for (const d of dates) {
    if (d.hasAvailableSlots) {
      for (const slot of APPOINTMENT_TIME_SLOTS) {
        if (!isTimeSlotPassed(d.date, slot)) {
          return { date: d.date, timeSlot: slot };
        }
      }
    }
  }

  const futureDate = dates.find((d) => !d.isPast) || dates[0];
  return {
    date: futureDate?.date || getTodayDateIST(),
    timeSlot: APPOINTMENT_TIME_SLOTS[0],
  };
}

/**
 * Formats a date string (YYYY-MM-DD or readable) into human label like "Tue, Sep 15" in Asia/Kolkata
 */
export function formatAppointmentDateLabel(dateStr: string, timeSlotStr = '12:00 PM'): string {
  const slotDate = getSlotStartDateTime(dateStr, timeSlotStr);
  if (!slotDate) return dateStr;
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(slotDate);
}

