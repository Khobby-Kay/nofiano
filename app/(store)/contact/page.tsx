export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="container-page grid gap-6 py-10 lg:grid-cols-2">
      <div>
        <h1 className="text-3xl font-extrabold">Contact Nofiano</h1>
        <p className="mt-3 text-muted">Accra, Ghana. WhatsApp and email are the fastest ways to reach us.</p>
        <p className="mt-4 text-sm">hello@nofiano.com</p>
        <p className="text-sm">+233 24 000 0000</p>
      </div>
      <form className="card space-y-4 p-6" action="mailto:hello@nofiano.com">
        <input name="name" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <textarea name="message" rows={5} placeholder="How can we help?" required />
        <button className="btn btn-primary">Send</button>
      </form>
    </div>
  );
}
