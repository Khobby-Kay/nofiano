import Image from "next/image";
import Link from "next/link";
import { availabilityLabel, discountPercent, formatMoney } from "@/lib/utils";

export type ProductCardData = {
  name: string;
  slug: string;
  pricePesewas: number;
  compareAtPesewas?: number | null;
  availability: string;
  estimatedArrival?: string | null;
  shipment?: { reference: string } | null;
  images: { url: string; alt: string }[];
  channel: string;
  minOrderQty?: number;
  rating?: number | null;
  reviewCount?: number;
};

export function ProductCard({ product }: { product: ProductCardData }) {
  const image = product.images[0];
  const preorder = product.availability === "PRE_ORDER";
  const farm = product.channel === "FARM_FRESH";
  const off = discountPercent(product.pricePesewas, product.compareAtPesewas);

  return (
    <Link href={`/product/${product.slug}`} className="card group block h-full hover:shadow-md">
      <div className={`relative aspect-square overflow-hidden ${farm ? "bg-sand" : "bg-white"}`}>
        {image && (
          <Image
            src={image.url}
            alt={image.alt}
            fill
            className={`${farm ? "object-cover" : "object-contain p-3"} transition duration-300 group-hover:scale-105`}
            sizes="(min-width: 1280px) 16vw, (min-width: 768px) 30vw, 45vw"
          />
        )}
        {off > 0 && (
          <span className="absolute right-2 top-2 bg-[#feefde] px-1.5 py-0.5 text-xs font-bold text-brand">
            -{off}%
          </span>
        )}
        {preorder && (
          <span className="badge absolute left-2 top-2 bg-brand text-white">Pre-order</span>
        )}
        {farm && !preorder && (
          <span className="badge absolute left-2 top-2 bg-farm text-white">Farm</span>
        )}
      </div>
      <div className="space-y-0.5 p-2 sm:space-y-1 sm:p-2.5">
        <h3 className="line-clamp-2 min-h-8 text-[12px] leading-snug sm:min-h-10 sm:text-[13px]">{product.name}</h3>
        <p className="text-[15px] font-bold sm:text-base">{formatMoney(product.pricePesewas)}</p>
        {product.compareAtPesewas && product.compareAtPesewas > product.pricePesewas && (
          <p className="text-xs text-muted line-through">{formatMoney(product.compareAtPesewas)}</p>
        )}
        {product.rating ? (
          <p className="text-[11px] text-muted">
            ★ {product.rating.toFixed(1)} ({product.reviewCount ?? 0})
          </p>
        ) : null}
        {preorder && product.estimatedArrival && (
          <p className="text-[11px] text-muted">Arrives {product.estimatedArrival}</p>
        )}
        {product.availability !== "AVAILABLE" && product.availability !== "PRE_ORDER" && (
          <p className="text-[11px] text-muted">{availabilityLabel(product.availability)}</p>
        )}
      </div>
    </Link>
  );
}
