import { AdminTable, PageHead, StatusBadge } from "@/components/admin/ui";

export const metadata = { title: "Product Tax" };

const rows = [
  { name: "Standard goods", rate: "0%", region: "Ghana", status: "ACTIVE" },
  { name: "Farm Fresh produce", rate: "0%", region: "Ghana", status: "ACTIVE" },
  { name: "Branding / print", rate: "0%", region: "Ghana", status: "ACTIVE" },
];

export default function AdminTax() {
  return (
    <div>
      <PageHead title="Product Tax" lede="Prices are shown in GHS. VAT is not added at checkout in v1." />
      <AdminTable headers={["Tax class", "Rate", "Region", "Status"]}>
        {rows.map((r) => (
          <tr key={r.name} className="border-t border-[#eef0f2]">
            <td className="px-4 py-3 font-semibold">{r.name}</td>
            <td className="px-4 py-3">{r.rate}</td>
            <td className="px-4 py-3">{r.region}</td>
            <td className="px-4 py-3">
              <StatusBadge status={r.status} />
            </td>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}
