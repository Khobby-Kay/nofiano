import Link from "next/link";

export function RequestFab() {
  return (
    <Link
      href="/request"
      className="fixed bottom-6 right-5 z-30 hidden rounded-full bg-brand px-4 py-3 text-sm font-bold text-white shadow-lg hover:bg-brand-dark md:inline-flex"
    >
      Request Anything
    </Link>
  );
}
