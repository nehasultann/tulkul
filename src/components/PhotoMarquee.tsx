import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";

/** An endless, slowly drifting strip of product photos. Pauses on hover. */
export default function PhotoMarquee() {
  const strip = [...products, ...products];
  return (
    <div className="marquee-pause overflow-hidden py-6" style={{ background: "#2f2013" }}>
      <div className="flex w-max animate-marquee gap-5 pr-5">
        {strip.map((p, i) => (
          <Link
            key={i}
            href={`/products/${p.category}/${p.slug}`}
            aria-hidden={i >= products.length}
            tabIndex={i >= products.length ? -1 : undefined}
            className="group relative h-40 w-32 shrink-0 overflow-hidden rounded-xl sm:h-48 sm:w-40"
          >
            <Image
              src={p.photo}
              alt={p.name}
              fill
              sizes="160px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-8 font-serif text-base text-cream transition-transform duration-500 group-hover:-translate-y-1">
              {p.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
