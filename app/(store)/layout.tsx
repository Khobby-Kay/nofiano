import { StoreChrome } from "@/components/store-chrome";
import { getSession } from "@/lib/auth";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  return <StoreChrome userName={user?.name}>{children}</StoreChrome>;
}
