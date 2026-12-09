export function KaytechCredit({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      Developed by{" "}
      <a
        href="https://www.kaytechafrica.com"
        target="_blank"
        rel="noreferrer"
        className="text-brand hover:underline"
      >
        Kaytech Africa
      </a>
    </p>
  );
}
