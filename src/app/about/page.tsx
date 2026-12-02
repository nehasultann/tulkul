import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "@/lib/products";
import Reveal from "@/components/Reveal";
import WhatWeDo from "@/components/WhatWeDo";

export const metadata: Metadata = {
  title: "Our Story — Tul Kul",
  description:
    "Tul Kul is a small Kashmiri house packing the whole of the valley's harvest under a single name.",
};

function photoOf(slug: string) {
  return getProductBySlug(slug)?.photo ?? "/images/brand-mark.png";
}

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      {/* Story */}
      <section className="relative px-6 py-24 sm:px-[8vw] sm:py-28" style={{ background: "#2f2013", color: "#efe2c8" }}>
        <div className="mx-auto grid max-w-[1100px] items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-[72px]">
          <div>
            <Reveal direction="left">
              <div className="eyebrow mb-5" style={{ color: "#d98a2b" }}>
                Our Roots
              </div>
              <h1 className="font-serif text-4xl leading-[1.05] sm:text-5xl" style={{ fontWeight: 500 }}>
                Tul Kul — the whole harvest, from one valley.
              </h1>
            </Reveal>
            <Reveal direction="left" delay={120}>
              <p className="mt-6 font-serif text-xl leading-[1.55] sm:text-[22px]" style={{ color: "#e4d5b7" }}>
                The chinar — <em>booni</em> in Kashmiri — is the great plane
                tree whose five-fingered leaf turns crimson each autumn over
                the valley. <em>Tul-kul</em> means <em>all of it, the whole</em>
                : the entire harvest of Kashmir, gathered under one name.
              </p>
            </Reveal>
            <Reveal direction="left" delay={220}>
              <p className="mt-5 max-w-[520px] text-[15.5px] leading-[1.85]" style={{ color: "#c9b58e" }}>
                Everything we pack is 100% from Kashmir and nothing else —
                almonds, walnuts, apricots, berries, chillies, saffron and raw
                honey, all grown, dried and gathered in the valley. Natural,
                unbleached, unrushed: picked by hand, sun-dried the old way,
                and sealed with nothing added.
              </p>
            </Reveal>
          </div>
          <div className="relative mx-auto grid w-full max-w-[420px] grid-cols-2 gap-4">
            {[
              { src: "/images/real/pouch-mountains.jpg", alt: "A Tul Kul pouch held up over the valley" },
              { src: "/images/real/saffron-boxes.jpg", alt: "Boxes of Kashmiri saffron" },
              { src: "/images/real/hamper-basket-2.jpg", alt: "A Tul Kul gift basket" },
              { src: "/images/real/pumpkin-seeds.jpg", alt: "A bag of Tul Kul pumpkin seeds" },
            ].map((img, i) => (
              <Reveal key={img.src} direction="zoom" delay={150 + i * 140} className={i % 2 === 1 ? "mt-8" : ""}>
                <div className="photo-sheen img-curtain relative aspect-[3/4] overflow-hidden rounded-2xl shadow-[0_24px_50px_rgba(0,0,0,0.45)]">
                  <Image src={img.src} alt={img.alt} fill sizes="210px" className="object-cover transition-transform duration-700 hover:scale-110" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhatWeDo />

      {/* ===================== OUR COMPANY ===================== */}
      <section
        className="px-6 py-24 sm:px-[8vw] sm:py-28"
        style={{ background: "linear-gradient(160deg,#d9c4a1,#c6ac84 55%,#b89c76)" }}
      >
        <div className="mx-auto grid max-w-[1080px] items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-[72px]">
          <Reveal direction="left" className="flex justify-center">
            <div className="relative h-[380px] w-[280px] transition-transform duration-500 hover:-translate-y-2 sm:h-[500px] sm:w-[360px]">
              <div
                className="absolute left-0 right-0 top-0 z-10 h-[40px] rounded-t-2xl sm:h-[52px]"
                style={{
                  background:
                    "repeating-linear-gradient(90deg, rgba(60,40,20,0.16) 0 2px, rgba(255,255,255,0.08) 2px 8px), linear-gradient(180deg,#cbab80,#c1a173)",
                  boxShadow:
                    "inset 0 -7px 9px -5px rgba(47,32,19,0.45), inset 0 2px 3px rgba(255,255,255,0.25)",
                }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 overflow-hidden rounded-b-xl rounded-t-lg"
                style={{
                  top: 32,
                  background:
                    "linear-gradient(100deg, rgba(47,32,19,0.20) 0%, rgba(255,255,255,0.12) 20%, rgba(47,32,19,0.02) 48%, rgba(255,255,255,0.07) 74%, rgba(47,32,19,0.22) 100%), linear-gradient(180deg,#c8a679,#bd9a6b 60%,#b58f60)",
                  boxShadow:
                    "0 42px 70px rgba(47,32,19,0.42), inset 0 3px 5px rgba(255,255,255,0.14), inset 0 -14px 22px rgba(47,32,19,0.16)",
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 sm:p-10">
                  <Image
                    src="/images/logo-badge-transparent.png"
                    alt="Tul Kul — 100% Pure Kashmiri"
                    width={272}
                    height={272}
                    className="h-auto w-[190px] sm:w-[272px]"
                    style={{ mixBlendMode: "multiply" }}
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={120}>
            <div className="eyebrow mb-4" style={{ color: "#5a3b22" }}>
              Our Company
            </div>
            <h2 className="font-serif text-4xl leading-[1.04] sm:text-5xl" style={{ color: "#2f2013", fontWeight: 500 }}>
              One valley, one mark.
            </h2>
            <p className="mt-5 font-serif text-lg leading-[1.55] sm:text-xl" style={{ color: "#3b2a1a" }}>
              Tul Kul is a small Kashmiri house packing the whole of the
              valley&rsquo;s harvest under a single name — nuts, berries,
              chillies, saffron and honey, nothing brought in from outside.
            </p>
            <p className="mt-4 max-w-[460px] text-[15px] leading-[1.85]" style={{ color: "#5a4632" }}>
              Our logo — the chinar leaf with walnut and almond, ringed by{" "}
              <em>100% Pure Kashmiri</em> — is our seal. It sits on every
              pouch, tin and jar, printed in one walnut-brown ink.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 py-20 sm:px-[8vw]" style={{ background: "#e9dcc3" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 sm:grid-cols-3">
          {[
            {
              photo: "walnuts",
              title: "The chinar mark",
              body: "Our logo — the chinar leaf with walnut and almond, ringed by the promise of 100% pure Kashmiri.",
            },
            {
              photo: "acacia-honey",
              title: "Nothing added",
              body: "Hand-picked, sun-dried and sealed with nothing added — one harvest, one jar at a time.",
            },
            {
              photo: "dried-apricots",
              title: "Hand-picked, sun-dried",
              body: "Picked by hand, dried the old way on rooftops and branches — and photographed just as it reaches you.",
            },
          ].map((v, i) => (
            <Reveal key={v.title} delay={i * 120} className="text-center">
              <div className="group inline-block">
                <span className="photo-sheen relative mx-auto block h-28 w-28 overflow-hidden rounded-full ring-2 ring-rust/30 ring-offset-4 ring-offset-[#e9dcc3] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:ring-rust">
                  <Image src={photoOf(v.photo)} alt="" fill sizes="112px" className="object-cover transition-transform duration-700 group-hover:scale-115" />
                </span>
              </div>
              <h3 className="mt-5 font-serif text-2xl text-ink">{v.title}</h3>
              <p className="mt-2 text-sm text-walnut-light">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Origin */}
      <section className="px-6 py-20 sm:px-[8vw]" style={{ background: "#d8c7a0" }}>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal direction="left" className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <div className="photo-sheen img-curtain relative h-full w-full overflow-hidden rounded-2xl shadow-[0_30px_60px_rgba(47,32,19,0.3)]">
              <Image
                src="/images/real/our-range.jpg"
                alt="The Tul Kul range — walnuts, mamra almonds, figs, berries, saffron, chillies and honey"
                fill
                sizes="(min-width: 1024px) 448px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal direction="right" delay={120}>
            <span className="eyebrow text-rust">Kashmir · Est. Srinagar</span>
            <h2 className="mt-3 font-serif text-4xl text-ink">
              Booni — a whole harvest, gathered
            </h2>
            <p className="mt-5 max-w-md text-walnut leading-[1.85]">
              &ldquo;Tul-kul&rdquo; means &ldquo;pick and gather&rdquo; — the
              everyday act at the heart of what we do. Orchards on the valley
              floor, hives among the pine forest, and fields of saffron at
              first light: each harvest is gathered by hand and packed close
              to where it grows.
            </p>
            <Link
              href="/products"
              className="group mt-4 inline-flex w-fit items-center gap-2 py-2.5 text-sm font-medium uppercase tracking-wider text-rust transition-colors hover:text-ochre"
            >
              Shop the harvest
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
