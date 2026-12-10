import Link from "next/link";
import { cn } from "@/lib/utils";

export function PageHead({
  title,
  lede,
  action,
}: {
  title: string;
  lede?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-[#2b2f33]">{title}</h1>
        <p className="mt-1 text-xs capitalize text-[#9aa0a6]">
          Home <span className="text-brand">{" > "}{title}</span>
        </p>
        {lede ? <p className="mt-2 text-sm text-[#6b7280]">{lede}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Kpi({
  label,
  value,
  hint,
  href,
}: {
  label: string;
  value: string | number;
  hint?: string;
  href?: string;
}) {
  const inner = (
    <article className="rounded-2xl border border-[#eef0f2] bg-white p-5 shadow-sm">
      <p className="text-[11px] font-bold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-2 text-2xl font-extrabold text-ink">{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </article>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

export function StatusBadge({ status }: { status: string }) {
  const key = status.toUpperCase();
  const tone =
    key.includes("DELIVER") || key.includes("SUCCESS") || key === "AVAILABLE" || key === "PAID" || key === "COMPLETED"
      ? "bg-farm-light text-farm"
      : key.includes("PENDING") || key.includes("NEW") || key.includes("QUOTED") || key.includes("TRANSIT")
        ? "bg-[#feefde] text-brand-dark"
        : key.includes("CANCEL") || key.includes("FAIL") || key.includes("REFUND") || key.includes("OUT_OF")
          ? "bg-red-50 text-red-700"
          : "bg-sand text-ink";
  return <span className={cn("badge whitespace-nowrap", tone)}>{status.replaceAll("_", " ")}</span>;
}

export function AdminTable({
  headers,
  children,
}: {
  headers: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-auto rounded-2xl border border-[#eef0f2] bg-white shadow-sm">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-[#fafafa] text-[11px] font-bold uppercase tracking-wide text-muted">
          <tr>
            {headers.map((h) => (
              <th key={h} className="px-4 py-3">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
