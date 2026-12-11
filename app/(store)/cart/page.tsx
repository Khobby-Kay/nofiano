"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { cartTotals, groupCart, lineDue } from "@/lib/cart";
import { formatMoney } from "@/lib/utils";

export default function CartPage() {
  const { items, setQty, remove } = useCart();
  const { ready, farm, preByShipment } = groupCart(items);
  const totals = cartTotals(items);

  if (items.length === 0) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-extrabold">Your cart is empty</h1>
        <Link href="/shop" className="btn btn-primary mt-6">
          Start shopping
        </Link>
      </div>
    );
  }

  function Group({ title, note, list }: { title: string; note?: string; list: typeof items }) {
    if (!list.length) return null;
    return (
      <section className="card p-4">
        <h2 className="font-bold">{title}</h2>
        {note && <p className="mt-1 text-sm text-muted">{note}</p>}
        <ul className="mt-4 space-y-4">
          {list.map((item) => (
            <li key={`${item.productId}-${item.variantId}-${item.note}`} className="flex gap-3 sm:gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-sand sm:h-20 sm:w-20">
                {item.image && <Image src={item.image} alt="" fill className="object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/product/${item.slug}`} className="line-clamp-2 font-medium">
                  {item.name}
                </Link>
                <p className="text-sm text-muted">
                  {item.variantName} · {formatMoney(item.unitPricePesewas)}
                </p>
                {item.note && <p className="text-xs text-muted">{item.note}</p>}
                {item.estimatedArrival && (
                  <p className="text-xs text-muted">Arrival {item.estimatedArrival}</p>
                )}
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <input
                    className="w-20 min-h-11"
                    type="number"
                    min={item.minOrderQty}
                    value={item.quantity}
                    onChange={(e) => setQty(item.productId, item.variantId, Number(e.target.value))}
                  />
                  <button className="text-sm text-brand" onClick={() => remove(item.productId, item.variantId)}>
                    Remove
                  </button>
                  <p className="ml-auto text-sm font-bold sm:hidden">{formatMoney(item.unitPricePesewas * item.quantity)}</p>
                </div>
              </div>
              <div className="hidden text-right text-sm sm:block">
                <p className="font-bold">{formatMoney(item.unitPricePesewas * item.quantity)}</p>
                {item.paymentModel !== "FULL" && (
                  <p className="text-muted">Due now {formatMoney(lineDue(item))}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <div className="container-page grid gap-4 py-4 max-md:pb-24 md:py-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-3">
        <h1 className="text-2xl font-extrabold">Cart ({items.length})</h1>
        <Group title="Ready stock & branding" note="Packed from current inventory / print shop." list={ready} />
        {[...preByShipment.entries()].map(([ref, list]) => (
          <Group
            key={ref}
            title={`Pre-order · ${ref}`}
            note="Deposit may be due now. Balance is requested when the shipment arrives."
            list={list}
          />
        ))}
        <Group
          title="Farm Fresh"
          note="Scheduled delivery or farm collection. Independent of import shipments."
          list={farm}
        />
      </div>
      <aside className="card h-fit p-5">
        <p className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-bold">{formatMoney(totals.subtotal)}</span>
        </p>
        <p className="mt-2 flex justify-between">
          <span>Due now</span>
          <span>{formatMoney(totals.dueNow)}</span>
        </p>
        {totals.balance > 0 && (
          <p className="mt-2 flex justify-between text-muted">
            <span>Later balance</span>
            <span>{formatMoney(totals.balance)}</span>
          </p>
        )}
        <Link href="/checkout" className="btn btn-primary mt-6 w-full max-md:!hidden">
          Checkout
        </Link>
      </aside>
      <div className="sticky-buy">
        <div className="min-w-0">
          <p className="truncate text-[11px] text-muted">Due now</p>
          <p className="text-base font-extrabold leading-none">{formatMoney(totals.dueNow)}</p>
        </div>
        <Link href="/checkout" className="btn btn-primary min-h-11 flex-1">
          Checkout
        </Link>
      </div>
    </div>
  );
}
