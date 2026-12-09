import { redirect } from "next/navigation";

export const metadata = { title: "FAQs" };

export default function FaqsPage() {
  redirect("/help");
}
