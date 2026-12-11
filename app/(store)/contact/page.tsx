import { CONTACT } from "@/components/brand";
import { ContactForm } from "@/components/contact-form";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="container-page grid gap-6 py-5 md:py-10 lg:grid-cols-2">
      <div>
        <h1 className="text-2xl font-extrabold md:text-3xl">Contact Nofiano</h1>
        <p className="mt-3 text-muted">Accra, Ghana. WhatsApp and email are the fastest ways to reach us.</p>
        <div className="mt-5 space-y-1">
          <a href={`mailto:${CONTACT.email}`} className="block min-h-11 py-2 font-semibold text-brand">
            {CONTACT.email}
          </a>
          <a href={CONTACT.telHref} className="block min-h-11 py-2">
            {CONTACT.phoneDisplay}
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary mt-2 w-full sm:w-fit"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
