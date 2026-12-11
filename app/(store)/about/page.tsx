import { CONTACT, Logo } from "@/components/brand";

export const metadata = { title: "About Nofiano" };

export default function AboutPage() {
  return (
    <div className="container-page max-w-3xl py-10">
      <Logo withTagline />
      <h1 className="mt-8 text-3xl font-extrabold">About Nofiano</h1>
      <p className="mt-2 text-lg font-bold text-brand">Global Sourcing</p>
      <p className="mt-4 text-muted">
        Nofiano is a Ghana marketplace for everyday shopping — phones, electronics, fashion, home —
        plus custom branding, Farm Fresh produce, international pre-order shipments, and a Request
        Anything sourcing desk.
      </p>
      <p className="mt-4 text-muted">
        A crate of tomatoes is not treated like a container of appliances, and a custom sourcing
        request is quoted before anyone pays.
      </p>
      <p className="mt-6 text-sm">
        <a href={`mailto:${CONTACT.email}`} className="font-semibold text-brand">
          {CONTACT.email}
        </a>
        {" · "}
        <a href={CONTACT.telHref} className="font-semibold text-brand">
          {CONTACT.phoneDisplay}
        </a>
      </p>
    </div>
  );
}
