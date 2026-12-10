import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function ProfilePage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const user = await db.user.findUnique({ where: { id: session.id } });
  if (!user) redirect("/login");
  return (
    <div className="container-page max-w-lg py-10">
      <h1 className="text-2xl font-extrabold md:text-4xl">Profile</h1>
      <form action="/api/account/profile" method="post" className="mt-6 space-y-4">
        <input name="name" defaultValue={user.name} />
        <input name="phone" defaultValue={user.phone ?? ""} placeholder="Phone" />
        <input name="whatsapp" defaultValue={user.whatsapp ?? ""} placeholder="WhatsApp" />
        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  );
}
