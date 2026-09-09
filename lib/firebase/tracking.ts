// Marketing & Analytics Event Tracker (GA4 + Meta Pixel)

export interface TrackingEventParams {
  eventName: string;
  category?: string;
  label?: string;
  value?: number;
  leadId?: string;
  industry?: string;
  customData?: Record<string, any>;
}

export function trackConversionEvent({
  eventName,
  category,
  label,
  value,
  leadId,
  industry,
  customData,
}: TrackingEventParams) {
  if (typeof window === 'undefined') return;

  // 1. Google Analytics 4 (gtag)
  if (typeof (window as any).gtag === 'function') {
    (window as any).gtag('event', eventName, {
      event_category: category,
      event_label: label,
      value: value,
      lead_id: leadId,
      industry: industry,
      ...customData,
    });
  }

  // 2. Meta Pixel (fbq)
  if (typeof (window as any).fbq === 'function') {
    if (eventName === 'lead_created' || eventName === 'generate_lead') {
      (window as any).fbq('track', 'Lead', {
        content_name: label,
        content_category: industry,
        value: value || 100,
        currency: 'USD',
        ...customData,
      });
    } else if (eventName === 'appointment_booked') {
      (window as any).fbq('track', 'Schedule', {
        content_name: label,
        value: value || 250,
        currency: 'USD',
        ...customData,
      });
    } else {
      (window as any).fbq('trackCustom', eventName, {
        category,
        label,
        ...customData,
      });
    }
  }

  // 3. Operational In-App Event Dispatch
  const customEvent = new CustomEvent('leadoosia:analytics', {
    detail: { eventName, category, label, value, leadId, timestamp: new Date().toISOString() },
  });
  window.dispatchEvent(customEvent);

  console.info(`[Analytics Tracked] ${eventName}:`, { label, leadId, industry });
}
