'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { siteConfig, getWhatsAppUrl } from '@/config/site';

interface WhatsAppWidgetProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export default function WhatsAppWidget({
  phoneNumber,
  defaultMessage,
}: WhatsAppWidgetProps) {
  const waUrl = getWhatsAppUrl(defaultMessage || siteConfig.whatsapp.defaultMessage);

  return (
    <div className="hidden sm:flex fixed bottom-6 left-6 z-40 items-center gap-3">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Leadoosia team on WhatsApp"
        className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-soft-lg hover:scale-110 active:scale-95 transition-all duration-300"
      >
        {/* Subtle pulsing outer ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none" />
        <MessageCircle className="w-6 h-6 fill-white" />

        {/* Hover Tooltip */}
        <span className="absolute left-14 whitespace-nowrap px-3 py-1.5 rounded-xl bg-navy-900 text-white text-xs font-medium shadow-md opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-200">
          Chat with Property Desk
        </span>
      </a>
    </div>
  );
}
