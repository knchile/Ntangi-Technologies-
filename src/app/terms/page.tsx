import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for using the Ntangi Technologies website and engaging our services.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-ink-900 sm:text-4xl">Terms of Service</h1>
        <p className="mt-3 text-sm text-ink-500">Last updated: {new Date().getFullYear()}</p>

        <div className="prose-content mt-10 space-y-8 text-ink-700">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Using this website</h2>
            <p className="mt-3 leading-relaxed">
              This website is provided by Ntangi Technologies to share information about our services and to
              let you get in touch about a potential project. The content on this site is for general
              information and does not constitute a binding offer or contract.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Project engagements</h2>
            <p className="mt-3 leading-relaxed">
              Submitting a form on this website is an enquiry, not a commitment on either side. The specific
              scope, timeline, cost and terms for any project are agreed separately in writing before work
              begins.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Intellectual property</h2>
            <p className="mt-3 leading-relaxed">
              The Ntangi Technologies name, logo and the content of this website belong to Ntangi Technologies
              and may not be copied or reused without permission.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Limitation of liability</h2>
            <p className="mt-3 leading-relaxed">
              We make reasonable efforts to keep this website accurate and available, but it is provided
              &quot;as is&quot; without warranties of any kind. We are not liable for any loss arising from
              your use of this website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Contact</h2>
            <p className="mt-3 leading-relaxed">
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-green-700 underline">
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
