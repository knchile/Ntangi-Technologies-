import { siteConfig } from "@/lib/site-config";

/** A wa.me link that opens a chat with Ntangi Technologies with a message already typed in. */
export function whatsappLink(message = "Hello Ntangi Technologies, I'd like to ask about ") {
  return `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(message)}`;
}
