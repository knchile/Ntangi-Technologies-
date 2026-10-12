import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Phones only: WhatsApp and quote actions pinned to the bottom of the screen,
 * because most visitors arrive from Facebook on a phone and should never have
 * to scroll to find a way to reach us.
 */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-200 bg-white/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-green-600 text-[0.9375rem] font-bold text-white active:bg-green-700"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          WhatsApp us
        </a>
        <Link
          href="/start-project"
          className="inline-flex h-12 items-center justify-center rounded-lg bg-gold-400 text-[0.9375rem] font-bold text-forest-950 active:bg-gold-500"
        >
          Get a free quote
        </Link>
      </div>
    </div>
  );
}
