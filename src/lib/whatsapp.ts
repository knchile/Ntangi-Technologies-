import { siteConfig } from "@/lib/site-config";

/**
 * Builds a wa.me link with a prefilled message. Defaults to a generic
 * FarmMap enquiry prompt since that's the primary use on this site right
 * now; pass a custom message for other contexts.
 */
export function waLink(message?: string): string {
  const text =
    message ??
    "Hello Ntangi Tech, I'm interested in FarmMap. My location is: ___ and my farm/licence size is: ___";
  return `https://wa.me/${siteConfig.contact.phoneE164.replace("+", "")}?text=${encodeURIComponent(text)}`;
}
