import { CategoryStrip } from "@/components/category-strip";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PromoBar } from "@/components/promo-bar";
import { RequestFab } from "@/components/request-fab";
import { TabBar } from "@/components/tab-bar";
import { getSession } from "@/lib/auth";

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const user = await getSession();
  return (
    <>
      <PromoBar />
      <Header userName={user?.name} />
      <CategoryStrip />
      <main className="store-main">{children}</main>
      <RequestFab />
      <Footer />
      <TabBar />
    </>
  );
}
