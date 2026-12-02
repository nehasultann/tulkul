import Image from "next/image";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, whatsappUrl } from "@/lib/contact";

function Photo({
  src,
  alt,
  className = "",
  sizes = "400px",
  contain = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  contain?: boolean;
}) {
  return (
    <div
      className={`group photo-sheen img-curtain relative overflow-hidden rounded-2xl shadow-[0_22px_44px_rgba(47,32,19,0.22)] ${
        contain ? "bg-[#f3ebe0]" : ""
      } ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={`${contain ? "object-contain" : "object-cover"} transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]`}
      />
    </div>
  );
}

function Chip({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`rounded-full border px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] ${
        dark ? "border-[#4a3421] text-dark-muted" : "border-rust/30 text-rust"
      }`}
    >
      {children}
    </span>
  );
}

export default function WhatWeDo() {
  return (
    <>
      {/* ---------- Valley banner ---------- */}
      <section className="relative h-[60vh] min-h-[380px] overflow-hidden">
        <Parallax speed={-0.18} className="absolute inset-[-12%_0]">
          <Image
            src="/images/real/pouches-valley.jpg"
            alt="Tul Kul pouches on a table above a Kashmiri valley"
            fill
            sizes="100vw"
            className="animate-ken-burns object-cover"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-[#2f2013]/85 via-[#2f2013]/30 to-transparent" />
        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-14 text-center">
          <Reveal>
            <div className="eyebrow mb-3 text-ochre">Packed in the valley</div>
            <h2 className="font-serif text-4xl text-cream sm:text-6xl" style={{ fontWeight: 500 }}>
              From Kashmir, to your table.
            </h2>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-[8vw] sm:py-28" style={{ background: "#f2e8d2" }}>
        <div className="mx-auto max-w-[1180px]">
          <Reveal className="mb-20 text-center">
            <div className="eyebrow mb-3 text-rust">What we do</div>
            <h2 className="font-serif text-4xl text-ink sm:text-[52px]" style={{ fontWeight: 500 }}>
              More than a pouch of dry fruit
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] font-serif text-lg italic text-text-emphasis sm:text-xl">
              Festive hampers, everyday nourishment, and a stall you can walk up to.
            </p>
          </Reveal>

          {/* ---------- Gifting ---------- */}
          <div id="gifting" className="scroll-mt-28 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div className="grid h-[460px] grid-cols-2 grid-rows-6 gap-4 sm:h-[560px]">
              <Reveal direction="zoom" className="row-span-4">
                <Photo src="/images/real/hamper-basket.jpg" alt="Tul Kul gift basket with potlis, pouches and honey jars" className="h-full" />
              </Reveal>
              <Reveal direction="zoom" delay={120} className="row-span-3">
                <Photo src="/images/real/gift-potli.jpg" alt="Mixed dry fruit gift potli" className="h-full" />
              </Reveal>
              <Reveal direction="zoom" delay={240} className="row-span-3">
                <Photo src="/images/real/picnic-honey-jam.jpg" alt="Tul Kul honey, apple jam and gift bag" className="h-full" />
              </Reveal>
              <Reveal direction="zoom" delay={360} className="row-span-2">
                <Photo src="/images/real/hamper-basket-2.jpg" alt="Gift hamper with walnuts, almonds and honey" className="h-full" />
              </Reveal>
            </div>

            <Reveal direction="right" delay={150}>
              <div className="eyebrow mb-4 text-rust">01 · Gifting season</div>
              <h3 className="font-serif text-4xl leading-[1.05] text-ink sm:text-5xl" style={{ fontWeight: 500 }}>
                Hampers &amp; potlis, made to be given.
              </h3>
              <p className="mt-5 max-w-[460px] text-[15px] leading-[1.85] text-walnut">
                Eid, Diwali, weddings or a thank-you to your team — we put
                together baskets of walnuts, almonds, saffron and raw honey,
                tied in golden potlis and sealed with our chinar mark. Pick a
                ready hamper or tell us your budget and we&rsquo;ll build one.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Chip>Festive hampers</Chip>
                <Chip>Wedding favours</Chip>
                <Chip>Corporate gifting</Chip>
                <Chip>Bulk orders</Chip>
              </div>
              <a
                href={whatsappUrl("Hello Tul Kul! I'd like to plan a gift hamper.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(37,211,102,0.35)]"
              >
                <WhatsAppIcon size={16} />
                Plan a hamper
              </a>
            </Reveal>
          </div>

          {/* ---------- Healthy ---------- */}
          <div className="mt-28 sm:mt-36">
            <Reveal className="mx-auto max-w-[640px] text-center">
              <div className="eyebrow mb-4 text-rust">02 · Healthy by nature</div>
              <h3 className="font-serif text-4xl leading-[1.05] text-ink sm:text-5xl" style={{ fontWeight: 500 }}>
                Nothing added. Nothing taken away.
              </h3>
              <p className="mt-5 text-[15px] leading-[1.85] text-walnut">
                Sun-dried, unbleached and raw — so the goodness the valley put in
                is still there when you open the pack.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <Chip>No added sugar</Chip>
                <Chip>No preservatives</Chip>
                <Chip>Rich in antioxidants</Chip>
                <Chip>Omega-3</Chip>
                <Chip>Raw &amp; unfiltered</Chip>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                { src: "/images/real/walnuts-benefits.jpg", alt: "Benefits of walnuts — brain, heart and omega-3", title: "Walnuts", note: "Brain, heart & omega-3" },
                { src: "/images/real/berries-benefits.jpg", alt: "Dried blueberries and cranberries — rich in antioxidants and fibre", title: "Berries", note: "Antioxidants & fibre" },
                { src: "/images/real/acacia-honey-benefits.jpg", alt: "Acacia honey — pure, raw and unfiltered", title: "Acacia Honey", note: "Raw & unfiltered" },
              ].map((c, i) => (
                <Reveal key={c.title} delay={i * 130} direction="zoom">
                  <Photo src={c.src} alt={c.alt} className="aspect-square" sizes="(min-width: 640px) 33vw, 100vw" />
                  <div className="mt-4 text-center">
                    <div className="font-serif text-2xl text-ink">{c.title}</div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-label">{c.note}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Stalls ---------- */}
      <section id="stalls" className="scroll-mt-20 px-6 py-24 sm:px-[8vw] sm:py-28" style={{ background: "#2f2013" }}>
        <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal direction="left">
            <div className="eyebrow mb-4 text-ochre">03 · Stalls &amp; pop-ups</div>
            <h3 className="font-serif text-4xl leading-[1.05] text-dark-heading sm:text-5xl" style={{ fontWeight: 500 }}>
              Come and taste before you buy.
            </h3>
            <p className="mt-5 max-w-[460px] text-[15px] leading-[1.85] text-dark-muted">
              We set up at exhibitions and festive bazaars with the whole
              harvest on the table — nuts, berries, saffron, honey and spices
              — so you can see, smell and sample everything. Follow us to hear
              where we&rsquo;ll be next.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip dark>Exhibitions</Chip>
              <Chip dark>Festive bazaars</Chip>
              <Chip dark>Free tasting</Chip>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-ochre px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ochre transition-all duration-300 hover:-translate-y-0.5 hover:bg-ochre hover:text-ink"
            >
              Next stall · @{INSTAGRAM_HANDLE}
            </a>
          </Reveal>

          <div className="grid h-[460px] grid-cols-3 gap-4 sm:h-[540px]">
            <Reveal direction="zoom" className="col-span-2">
              <Photo src="/images/real/stall-table.jpg" alt="Tul Kul stall laid out at an exhibition" className="h-full" sizes="(min-width: 1024px) 420px, 66vw" />
            </Reveal>
            <div className="flex flex-col gap-4">
              <Reveal direction="zoom" delay={140} className="flex-1">
                <Photo src="/images/real/stall-customers.jpg" alt="Visitors browsing the Tul Kul stall" className="h-full" sizes="220px" />
              </Reveal>
              <Reveal direction="zoom" delay={280} className="flex-1">
                <Photo src="/images/real/stall-wide.jpg" alt="The Tul Kul stall at a pop-up" className="h-full" sizes="220px" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
