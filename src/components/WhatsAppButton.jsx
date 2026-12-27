import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/252619160317"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with MAVRO on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 h-13 px-4 rounded-full bg-[#111111] text-[#D6FF00] border border-[#D6FF00]/40 shadow-xl hover:bg-[#D6FF00] hover:text-[#111111] transition-all duration-300"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-extrabold uppercase tracking-wider pr-1">
        WhatsApp
      </span>
    </a>
  );
}
