"use client";

import { usePathname } from "next/navigation";
import { CategoryStrip } from "@/components/category-strip";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PromoBar } from "@/components/promo-bar";
import { RequestFab } from "@/components/request-fab";
import { TabBar } from "@/components/tab-bar";

export function StoreChrome({
  userName,
  children,
}: {
  userName?: string | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const auth = pathname === "/login" || pathname === "/register";

  return (
    <div className={auth ? undefined : "flex min-h-dvh flex-col"}>
      {!auth && <PromoBar />}
      <Header userName={userName} />
      {!auth && <CategoryStrip />}
      <main className={auth ? "store-main is-auth" : "store-main flex-1"}>{children}</main>
      {!auth && <RequestFab />}
      <Footer compact={auth} />
      <TabBar signedIn={Boolean(userName)} />
    </div>
  );
}
