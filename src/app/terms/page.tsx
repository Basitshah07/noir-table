import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms | NOIR TABLE",
  description:
    "Terms for the NOIR TABLE demonstration website: sample menu, prices, hours and reviews; reservations are not confirmed through this demo.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="NOIR TABLE is a demonstration website. The restaurant, menu, prices, opening hours, contact details and reviews shown here are sample content created to demonstrate design and functionality."
    >
      <section>
        <h2>Demonstration content</h2>
        <p className="mt-3">
          Nothing on this site is an offer from a real restaurant. Dish names,
          PKR prices, the F-7 Markaz address, phone number, email address,
          opening hours and guest reviews are illustrative samples and may be
          changed or removed at any time.
        </p>
      </section>
      <section>
        <h2>Reservations</h2>
        <p className="mt-3">
          Submitting the reservation form does not reserve a table. The form is
          a frontend demonstration with no booking backend: requests are not
          transmitted to, received by, or confirmed by any restaurant. To make a
          real reservation, contact a real restaurant through its own channels.
        </p>
      </section>
      <section>
        <h2>Photography</h2>
        <p className="mt-3">
          Photographs are licensed stock images used to demonstrate the design.
          They do not depict the actual premises, staff or dishes of any real
          business named here.
        </p>
      </section>
      <section>
        <h2>Before a real launch</h2>
        <p className="mt-3">
          A business adopting this design must publish its own terms covering
          reservations, cancellations, pricing and liability, connect the
          reservation form to a real booking process, and replace every sample
          detail with accurate information.
        </p>
      </section>
    </LegalPage>
  );
}
