import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Lock, FileText, Mail } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { useSiteCompany } from "@/lib/cms-client";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: `Privacy & Data Protection — ${COMPANY.name}` },
      {
        name: "description",
        content:
          "Privacy Policy and Data Protection Notice for Kotadiya Industries under India's DPDP Act, 2023 and GDPR.",
      },
      { property: "og:title", content: `Privacy & Data Protection — ${COMPANY.name}` },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const company = useSiteCompany();

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/50 py-20 sm:py-28">
        <div className="absolute inset-0 -z-10 eng-grid opacity-40" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mono-label mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" /> Data Protection & Compliance
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-metallic sm:text-5xl">
            Privacy Policy & Data Protection Notice
          </h1>
          <p className="mt-5 text-base text-muted-foreground sm:text-lg">
            {company.name} respects your privacy and processes personal data in accordance with
            India&apos;s Digital Personal Data Protection (DPDP) Act, 2023 and the EU/UK General Data
            Protection Regulation (GDPR).
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-4xl gap-8 px-4 sm:px-6 lg:px-8">
          <PolicyCard
            icon={<ShieldCheck size={18} className="text-primary" />}
            title="1. Data Fiduciary / Controller"
          >
            <p>
              The entity responsible for processing your personal data is{" "}
              <strong className="text-foreground">{company.name}</strong>. For any privacy questions,
              consent withdrawal, or grievance redressal, contact us at{" "}
              <a href={`mailto:${company.email}`} className="text-primary hover:underline">
                {company.email}
              </a>{" "}
              or{" "}
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="text-primary hover:underline">
                {company.phone}
              </a>
              .
            </p>
          </PolicyCard>

          <PolicyCard
            icon={<FileText size={18} className="text-primary" />}
            title="2. Data We Collect & Purpose of Processing"
          >
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Inquiry &amp; RFQ Information:</strong> Name,
                company name, business email, phone number, city/state/country, component
                requirements, and project notes.
              </li>
              <li>
                <strong className="text-foreground">Technical Drawings &amp; Files:</strong> PDFs,
                images, STEP/STP, DXF, and DWG files voluntarily uploaded for quotation and
                manufacturing feasibility review.
              </li>
              <li>
                <strong className="text-foreground">Purpose &amp; Lawful Basis:</strong> Processed
                strictly to evaluate manufacturing feasibility, prepare quotations, and communicate
                with you regarding your inquiry (explicit consent under DPDP Act Section 6; consent
                and pre-contractual steps under GDPR Article 6(1)(a) &amp; (b)).
              </li>
            </ul>
          </PolicyCard>

          <PolicyCard
            icon={<Lock size={18} className="text-primary" />}
            title="3. Storage, Confidentiality & Intellectual Property"
          >
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Uploaded technical drawings are stored in private, access-controlled storage and are
                never published or shared with unrelated third parties.
              </li>
              <li>
                We do not sell, rent, or trade your personal data. Access is restricted to
                authorized {company.name} personnel and essential infrastructure processors.
              </li>
              <li>
                Data is retained only as long as required to fulfill your inquiry/quotation or meet
                applicable statutory and commercial record-keeping obligations.
              </li>
              <li>
                This website does not use third-party advertising or behavioral tracking cookies.
              </li>
            </ul>
          </PolicyCard>

          <PolicyCard
            icon={<Mail size={18} className="text-primary" />}
            title="4. Your Rights Under DPDP Act & GDPR"
          >
            <p className="mb-3">You have the right to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Request access to or a summary of the personal data we hold about you.</li>
              <li>Request correction, completion, or updating of inaccurate personal data.</li>
              <li>
                Request erasure/deletion of your personal data and uploaded drawings, or withdraw your
                consent at any time.
              </li>
              <li>
                Register a grievance with our contact point at{" "}
                <a href={`mailto:${company.email}`} className="text-primary hover:underline">
                  {company.email}
                </a>{" "}
                (and escalate to the Data Protection Board of India or your local supervisory
                authority where applicable).
              </li>
            </ul>
          </PolicyCard>

          <div className="pt-2 text-sm text-muted-foreground">
            <Link to="/contact" className="font-semibold text-primary hover:underline">
              ← Back to Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function PolicyCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-sm bg-card p-6 metallic-border sm:p-8">
      <div className="mb-4 flex items-center gap-3">
        {icon}
        <h2 className="font-display text-xl font-semibold text-foreground">{title}</h2>
      </div>
      <div className="text-sm leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}
