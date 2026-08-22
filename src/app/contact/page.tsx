import type { Metadata } from "next";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/forms/contact-form";
import { siteConfig } from "@/lib/site-config";

const title = "Contact Us";
const description = "Get in touch with Ntangi Technologies — email, call or WhatsApp us, or send a message directly.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: `${title} | Ntangi Technologies`, description },
};

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-green-700">Contact</p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance text-ink-900 sm:text-5xl">
            Let&apos;s talk.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-600">
            Have a question, need support, or just want to explore an idea before committing to a project?
            Reach out directly — a real person reads every message.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-4 rounded-lg border border-ink-200 p-4 transition-colors hover:border-green-300"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-700">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Email</p>
                <p className="text-sm font-semibold text-ink-900">{siteConfig.contact.email}</p>
              </div>
            </a>
            <a
              href={`tel:${siteConfig.contact.phoneE164}`}
              className="flex items-center gap-4 rounded-lg border border-ink-200 p-4 transition-colors hover:border-green-300"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-700">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Phone</p>
                <p className="text-sm font-semibold text-ink-900">{siteConfig.contact.phoneDisplay}</p>
              </div>
            </a>
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-lg border border-ink-200 p-4 transition-colors hover:border-green-300"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-600">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">WhatsApp</p>
                <p className="text-sm font-semibold text-ink-900">Chat with us directly</p>
              </div>
            </a>
          </div>

          <p className="mt-8 text-sm text-ink-500">
            Based in {siteConfig.country}, working with clients across Africa.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-xl border border-ink-200 p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
