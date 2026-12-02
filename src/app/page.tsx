import Image from "next/image";
import Link from "next/link";
import { categories, getFeaturedProducts, getProductBySlug, getProductsByCategory } from "@/lib/products";
import { reviews } from "@/lib/reviews";
import { whatsappUrl } from "@/lib/contact";
import ProductCard from "@/components/ProductCard";
import Icon from "@/components/icons/Icon";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import ScrollHint from "@/components/ScrollHint";
import Reviews from "@/components/Reviews";
import PhotoMarquee from "@/components/PhotoMarquee";

// Fanned photo stacks either side of the hero title (large screens only).
const heroLeft = ["walnuts", "saffron", "dried-apricots"];
const heroRight = ["black-forest-honey", "kehwa", "dried-chilli"];

// The photo used for each category tile.
const categoryPhoto: Record<string, string> = {
  "dry-fruits-nuts": "walnuts",
  spices: "dried-chilli",
  teas: "kehwa",
  honey: "black-forest-honey",
  "saffron-wellness": "saffron",
};

const promises = [
  { title: "100% Pure Kashmiri", note: "Grown & packed in the valley" },
  { title: "Nothing added", note: "No sugar, no preservatives" },
  { title: "Hand-picked", note: "Sun-dried the old way" },
  { title: "Order on WhatsApp", note: "A real person replies" },
];

function photoOf(slug: string) {
  return getProductBySlug(slug)?.photo ?? "/images/brand-mark.png";
}

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <div style={{ overflowX: "hidden" }}>
      {/* ===================== HERO ===================== */}
      <section
        id="hero"
        className="relative flex min-h-[88vh] flex-col items-center justify-center px-6 py-16 text-center"
        style={{ background: "#d8c7a0" }}
      >
        <Reveal
          direction="none"
          className="absolute inset-x-0 top-8 hidden items-center justify-between px-8 text-xs tracking-[0.34em] uppercase sm:flex"
        >
          <span style={{ color: "#6b543b" }}>Kashmir · Est. Srinagar</span>
          <span style={{ color: "#6b543b" }}>Dry Fruits &amp; Saffron</span>
        </Reveal>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <Parallax speed={0.12} className="absolute" style={{ top: -40, left: -60 }}>
            <Icon name="chinar" className="opacity-10" style={{ width: 260, color: "#6e6b3e", transform: "rotate(-14deg)" }} />
          </Parallax>
          <Parallax speed={-0.1} className="absolute" style={{ bottom: -60, right: -60 }}>
            <Icon name="chinar" className="opacity-10" style={{ width: 300, color: "#6e6b3e", transform: "rotate(168deg)" }} />
          </Parallax>
          <Parallax speed={0.08} className="absolute animate-float-slow" style={{ top: "22%", right: "8%" }}>
            <Image src="/images/marks/mark-ochre.png" alt="" width={70} height={70} className="opacity-[0.18]" />
          </Parallax>
          <Parallax speed={-0.06} className="absolute animate-float-slow" style={{ bottom: "18%", left: "9%", animationDelay: "1.5s" }}>
            <Image src="/images/marks/mark-rust.png" alt="" width={56} height={56} className="opacity-[0.15]" />
          </Parallax>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[26vw] max-w-[360px] items-center xl:flex">
          <Parallax speed={0.1} className="relative ml-[3vw] h-[420px] w-full">
            {heroLeft.map((slug, i) => (
              <Reveal
                key={slug}
                direction="left"
                delay={300 + i * 160}
                className="absolute"
                style={{
                  width: 190 - i * 14,
                  height: 240 - i * 18,
                  top: i * 120,
                  left: i % 2 === 0 ? 0 : 120,
                  rotate: `${[-8, 6, -3][i]}deg`,
                }}
              >
                <div className="animate-float-slow relative h-full w-full overflow-hidden rounded-2xl shadow-[0_24px_50px_rgba(47,32,19,0.3)]" style={{ animationDelay: `${i * 1.2}s` }}>
                  <Image src={photoOf(slug)} alt="" fill sizes="220px" className="object-cover" priority={i === 0} />
                </div>
              </Reveal>
            ))}
          </Parallax>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[26vw] max-w-[360px] items-center xl:flex">
          <Parallax speed={-0.08} className="relative mr-[3vw] h-[420px] w-full">
            {heroRight.map((slug, i) => (
              <Reveal
                key={slug}
                direction="right"
                delay={380 + i * 160}
                className="absolute"
                style={{
                  width: 190 - i * 14,
                  height: 240 - i * 18,
                  top: i * 120,
                  right: i % 2 === 0 ? 0 : 120,
                  rotate: `${[7, -5, 4][i]}deg`,
                }}
              >
                <div className="animate-float-slow relative h-full w-full overflow-hidden rounded-2xl shadow-[0_24px_50px_rgba(47,32,19,0.3)]" style={{ animationDelay: `${0.6 + i * 1.2}s` }}>
                  <Image src={photoOf(slug)} alt="" fill sizes="220px" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </Parallax>
        </div>

        <Reveal delay={0} className="relative mb-1" style={{ filter: "drop-shadow(0 14px 24px rgba(59,42,26,0.16))" }}>
          <Image
            src="/images/brand-mark.png"
            alt="Tul Kul chinar leaf, walnut & saffron mark"
            width={236}
            height={236}
            className="h-auto w-[160px] sm:w-[236px]"
            priority
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="font-serif text-sm uppercase sm:text-base" style={{ letterSpacing: "0.5em", color: "#8f3a24" }}>
            The Chinar Valley
          </div>
        </Reveal>
        <Reveal delay={220}>
          <h1
            className="mt-2 font-serif font-semibold leading-[0.9] text-[72px] sm:text-[104px]"
            style={{ letterSpacing: "0.04em", color: "#2f2013" }}
          >
            TUL KUL
          </h1>
        </Reveal>
        <Reveal delay={340}>
          <div className="my-5 h-[1.5px] w-[140px] origin-center sm:w-[180px]" style={{ background: "#8f3a24", opacity: 0.6 }} />
        </Reveal>
        <Reveal delay={420}>
          <p className="max-w-xl font-serif text-lg italic sm:text-xl" style={{ color: "#4a3421" }}>
            Hand-picked almonds, walnuts, apricots, figs, berries, saffron &amp;
            honey from the orchards of Kashmir.
          </p>
        </Reveal>

        <Reveal delay={520}>
          <Link
            href="/products"
            className="mt-9 inline-block rounded-full px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(143,58,36,0.35)] hover:opacity-95"
            style={{ background: "#8f3a24" }}
          >
            Shop the Harvest
          </Link>
        </Reveal>

        <ScrollHint targetId="shop" />
      </section>

      {/* ===================== PHOTO STRIP ===================== */}
      <PhotoMarquee />

      {/* ===================== PROMISES STRIP ===================== */}
      <section className="border-y border-[#4a3421] px-6 py-7 sm:px-[8vw]" style={{ background: "#2f2013" }}>
        <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-6 lg:grid-cols-4">
          {promises.map((p, i) => (
            <Reveal key={p.title} delay={i * 90} className="flex items-center gap-3">
              <Icon name="chinar" className="h-7 w-auto shrink-0 text-ochre" />
              <div>
                <div className="font-serif text-lg leading-tight text-dark-heading">{p.title}</div>
                <div className="text-xs text-dark-muted">{p.note}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================== SHOP BY CATEGORY ===================== */}
      <section id="shop" className="scroll-mt-20 px-6 py-20 sm:px-[8vw] sm:py-24" style={{ background: "#e9dcc3" }}>
        <div className="mx-auto max-w-[1180px]">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="eyebrow mb-2 text-rust">Shop by category</div>
              <h2 className="font-serif text-4xl text-ink sm:text-[44px]" style={{ fontWeight: 500 }}>
                The whole harvest
              </h2>
            </div>
            <Link href="/products" className="signature text-[11px] uppercase tracking-[0.28em] text-walnut hover:text-rust">
              View all products
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5">
            {categories.map((c, i) => (
              <Reveal key={c.slug} delay={i * 80} direction="zoom" className={i === 0 ? "col-span-2 lg:col-span-1" : ""}>
                <Link
                  href={`/products/${c.slug}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_16px_36px_rgba(47,32,19,0.18)]"
                >
                  <Image
                    src={photoOf(categoryPhoto[c.slug])}
                    alt={c.name}
                    fill
                    sizes="(min-width: 1024px) 230px, 50vw"
                    className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <div className="font-serif text-xl leading-tight text-cream sm:text-2xl">{c.name}</div>
                    <div className="mt-1 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-cream/75">
                      <span>{getProductsByCategory(c.slug).length} items</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== BESTSELLERS ===================== */}
      <section className="px-6 py-20 sm:px-[8vw] sm:py-24" style={{ background: "#c9b590" }}>
        <div className="mx-auto max-w-[1180px]">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="eyebrow mb-2 text-ink">Bestsellers</div>
              <h2 className="font-serif text-4xl text-ink sm:text-[44px]" style={{ fontWeight: 500 }}>
                Most loved from the valley
              </h2>
            </div>
            <Link href="/products" className="signature text-[11px] uppercase tracking-[0.28em] text-ink hover:text-rust">
              Shop all
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 pt-6 sm:grid-cols-2 xl:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 90}>
                <ProductCard product={p} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== GIFTING BANNER ===================== */}
      <section className="px-6 py-20 sm:px-[8vw]" style={{ background: "#2f2013" }}>
        <div className="mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="left" className="grid h-[340px] grid-cols-2 gap-4 sm:h-[420px]">
            <div className="photo-sheen img-curtain relative overflow-hidden rounded-2xl">
              <Image src="/images/real/hamper-basket.jpg" alt="Tul Kul gift basket" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover transition-transform duration-1000 hover:scale-110" />
            </div>
            <div className="grid grid-rows-2 gap-4">
              <div className="photo-sheen img-curtain relative overflow-hidden rounded-2xl">
                <Image src="/images/real/gift-potli.jpg" alt="Dry fruit gift potli" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover transition-transform duration-1000 hover:scale-110" />
              </div>
              <div className="photo-sheen img-curtain relative overflow-hidden rounded-2xl">
                <Image src="/images/real/picnic-honey-jam.jpg" alt="Tul Kul honey and jam gift" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover transition-transform duration-1000 hover:scale-110" />
              </div>
            </div>
          </Reveal>
          <Reveal direction="right" delay={120}>
            <div className="eyebrow mb-4 text-ochre">Gifting season</div>
            <h2 className="font-serif text-4xl leading-[1.05] text-dark-heading sm:text-5xl" style={{ fontWeight: 500 }}>
              Hampers &amp; potlis, made to be given.
            </h2>
            <p className="mt-5 max-w-[460px] text-[15px] leading-[1.85] text-dark-muted">
              Eid, Diwali, weddings or corporate gifts — baskets of walnuts,
              almonds, saffron and raw honey, tied in golden potlis. Tell us
              your budget and we&rsquo;ll build one.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={whatsappUrl("Hello Tul Kul! I'd like to plan a gift hamper.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(37,211,102,0.35)]"
              >
                <WhatsAppIcon size={16} />
                Plan a hamper
              </a>
              <Link href="/about#gifting" className="signature text-[11px] uppercase tracking-[0.28em] text-dark-muted hover:text-ochre">
                Learn more
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== REVIEWS ===================== */}
      <Reviews reviews={reviews} />

      {/* ===================== STORY TEASER ===================== */}
      <section className="px-6 py-20 sm:px-[8vw] sm:py-24" style={{ background: "#d8c7a0" }}>
        <div className="mx-auto grid max-w-[1180px] items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal direction="left">
            <div className="photo-sheen img-curtain relative aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_30px_60px_rgba(47,32,19,0.25)]">
              <Image src="/images/real/pouches-valley.jpg" alt="Tul Kul pouches above a Kashmiri valley" fill sizes="(min-width: 1024px) 600px, 100vw" className="animate-ken-burns object-cover" />
            </div>
          </Reveal>
          <Reveal direction="right" delay={120}>
            <div className="eyebrow mb-4 text-rust">Our story</div>
            <h2 className="font-serif text-4xl leading-[1.05] text-ink sm:text-5xl" style={{ fontWeight: 500 }}>
              Tul Kul — the whole harvest, from one valley.
            </h2>
            <p className="mt-5 max-w-[480px] text-[15px] leading-[1.85] text-walnut">
              <em>Tul-kul</em> means <em>all of it, the whole</em>. Everything we
              pack is 100% from Kashmir — picked by hand, sun-dried the old way
              and sealed with nothing added. You&rsquo;ll also find us at
              stalls and pop-ups, with the whole harvest on the table.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block rounded-full px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(143,58,36,0.35)]"
              style={{ background: "#8f3a24" }}
            >
              Read our story
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
