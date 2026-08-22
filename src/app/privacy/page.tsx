import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Ntangi Technologies collects, uses and protects your information.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-ink-900 sm:text-4xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-ink-500">Last updated: {new Date().getFullYear()}</p>

        <div className="prose-content mt-10 space-y-8 text-ink-700">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Overview</h2>
            <p className="mt-3 leading-relaxed">
              This policy explains what information Ntangi Technologies (&quot;we&quot;, &quot;us&quot;) collects
              through this website, how we use it, and the choices you have. By using this site or submitting
              a form, you agree to the practices described here.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Information we collect</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              <li>Information you submit directly, such as your name, company, email, phone number and project details, when you use our contact or project forms.</li>
              <li>Basic technical information (such as browser type and general usage patterns) that helps us keep the site working well.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">How we use your information</h2>
            <p className="mt-3 leading-relaxed">
              We use the information you submit to respond to your enquiry, discuss a potential project, and
              provide services you request. We do not sell your personal information to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">How we protect your information</h2>
            <p className="mt-3 leading-relaxed">
              Form submissions are transmitted securely and used only for the purpose of responding to you. We
              take reasonable steps to protect the information you share with us.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Your rights</h2>
            <p className="mt-3 leading-relaxed">
              You can ask us what information we hold about you, request a correction, or ask us to delete it,
              by contacting us at{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-green-700 underline">
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink-900">Contact</h2>
            <p className="mt-3 leading-relaxed">
              Questions about this policy can be sent to{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-green-700 underline">
                {siteConfig.contact.email}
              </a>{" "}
              or {siteConfig.contact.phoneDisplay}.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
