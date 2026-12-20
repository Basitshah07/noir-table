import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | NOIR TABLE",
  description:
    "Privacy policy for the NOIR TABLE demonstration website. No personal data is collected or stored.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="NOIR TABLE is a demonstration website built to show restaurant owners what a professional online presence can look like. This page explains, honestly, what happens to your information here: nothing is collected."
    >
      <section>
        <h2>No data is collected</h2>
        <p className="mt-3">
          This demonstration site has no backend, no database and no analytics.
          Browsing these pages does not create an account and does not store
          personal information about you.
        </p>
      </section>
      <section>
        <h2>The reservation form</h2>
        <p className="mt-3">
          The reservation form runs entirely in your browser to demonstrate
          validation and feedback. Anything you type stays on your device; it is
          not sent to a restaurant, not stored, and does not confirm a booking.
          Please do not enter sensitive information into demonstration forms.
        </p>
      </section>
      <section>
        <h2>Maps and external links</h2>
        <p className="mt-3">
          Some links open external services such as Google Maps directions or
          social platforms.
          Those services have their own privacy policies, which apply once you
          interact with them.
        </p>
      </section>
      <section>
        <h2>Before a real launch</h2>
        <p className="mt-3">
          A real restaurant using this design must replace this page with its own
          privacy policy covering any booking system, contact forms, analytics
          and cookies it actually uses, and must replace all demonstration
          contact details, menu prices, hours and reviews with its own.
        </p>
      </section>
    </LegalPage>
  );
}
