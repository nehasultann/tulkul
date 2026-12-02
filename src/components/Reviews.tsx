import Image from "next/image";
import Link from "next/link";
import { averageRating, type Review } from "@/lib/reviews";
import { getProductBySlug } from "@/lib/products";
import Reveal from "@/components/Reveal";
import ScrollRow from "@/components/ScrollRow";

export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - (i - 1)));
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient id={`star-${i}-${Math.round(fill * 100)}`}>
                <stop offset={`${fill * 100}%`} stopColor="#d98a2b" />
                <stop offset={`${fill * 100}%`} stopColor="#d98a2b" stopOpacity="0.22" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#star-${i}-${Math.round(fill * 100)})`}
              d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"
            />
          </svg>
        );
      })}
    </span>
  );
}

function formatMonth(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1).toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

export function ReviewCard({ review, showProduct = true }: { review: Review; showProduct?: boolean }) {
  const product = review.product ? getProductBySlug(review.product) : undefined;
  return (
    <figure className="group h-full overflow-hidden rounded-2xl bg-cream/90 shadow-[0_10px_30px_rgba(47,32,19,0.1)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_26px_50px_rgba(47,32,19,0.2)]">
      <div className="photo-sheen relative aspect-[4/3] overflow-hidden">
        <Image
          src={review.photo}
          alt={review.label}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
        />
        {showProduct && (
          <span className="absolute bottom-3 left-3 rounded-full bg-ink/75 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-cream backdrop-blur">
            {product ? (
              <Link href={`/products/${product.category}/${product.slug}`} className="hover:text-ochre">
                {review.label}
              </Link>
            ) : (
              review.label
            )}
          </span>
        )}
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <Stars rating={review.rating} />
          <span className="text-xs text-walnut-light">{formatMonth(review.date)}</span>
        </div>
        <blockquote className="mt-3 font-serif text-lg italic leading-snug text-text-emphasis">
          &ldquo;{review.text}&rdquo;
        </blockquote>
        <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/10 pt-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rust font-serif text-base text-cream">
            {review.name.charAt(0)}
          </span>
          <span>
            <span className="block text-sm font-medium text-ink">{review.name}</span>
            <span className="block text-xs text-walnut-light">{review.city}</span>
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

/** Home-page reviews: rating summary + a masonry wall of photo reviews. */
export default function Reviews({ reviews }: { reviews: Review[] }) {
  const avg = averageRating(reviews);

  return (
    <section className="px-6 py-20 sm:px-[8vw] sm:py-24" style={{ background: "#efe2c8" }}>
      <div className="mx-auto max-w-[1180px]">
        <Reveal className="text-center">
          <div className="eyebrow mb-3 text-rust">Kind Words</div>
          <h2 className="font-serif text-4xl text-ink sm:text-[46px]" style={{ fontWeight: 500 }}>
            From kitchens across India
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3 text-walnut">
            <Stars rating={avg} size={18} />
            <span className="font-serif text-xl text-ink">{avg.toFixed(1)}</span>
            <span className="text-sm">from {reviews.length} reviews</span>
          </div>
        </Reveal>

        <div className="mt-10">
          <ScrollRow label="reviews">
            {reviews.map((r) => (
              <div key={r.name} className="w-[280px] shrink-0 snap-start sm:w-[300px]">
                <ReviewCard review={r} />
              </div>
            ))}
          </ScrollRow>
        </div>
      </div>
    </section>
  );
}
