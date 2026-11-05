"use client";

import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

/**
 * Fixed WhatsApp button shown on mobile only, so the primary FarmMap CTA
 * stays reachable with one thumb while scrolling. Desktop already has the
 * WhatsApp CTAs inline throughout the page, so this stays mobile-only to
 * avoid a redundant floating element on larger screens.
 */
export function FloatingWhatsAppButton() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ntangi Tech on WhatsApp about FarmMap"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-card-hover transition-transform hover:scale-105 active:scale-95 sm:hidden"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
