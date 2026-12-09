import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { RequestFab } from "@/components/request-fab";
import { TabBar } from "@/components/tab-bar";
import { getSession } from "@/lib/auth";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  return (
    <>
      <Header userName={user?.name} />
      <main className="store-main">{children}</main>
      <RequestFab />
      <Footer />
      <TabBar />
    </>
  );
}
