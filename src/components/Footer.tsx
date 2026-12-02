import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/products";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  whatsappUrl,
} from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="bg-ink text-dark-para">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-[8vw] md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Image
              src="/images/brand-mark.png"
              alt="Tul Kul"
              width={40}
              height={40}
              className="h-9 w-9 object-contain"
              style={{ filter: "brightness(0) saturate(100%) invert(88%) sepia(18%) saturate(360%) hue-rotate(2deg) brightness(1.03)" }}
            />
            <span className="font-serif text-xl tracking-wide text-dark-heading">
              TUL KUL
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-dark-muted">
            The whole harvest, from one valley. Everything we pack is 100%
            from Kashmir — almonds, walnuts, apricots, berries, chillies,
            saffron and raw honey, grown, dried and packed in the valley.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Tul Kul on Instagram, @${INSTAGRAM_HANDLE}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#4a3421] text-dark-muted transition-colors hover:border-ochre hover:text-ochre"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a
              href={whatsappUrl("Hello Tul Kul!")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Tul Kul on WhatsApp, ${WHATSAPP_DISPLAY}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#4a3421] text-dark-muted transition-colors hover:border-ochre hover:text-ochre"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 016.988 2.898 9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 text-sm text-dark-muted transition-colors hover:text-ochre"
            >
              @{INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        <div>
          <h3 className="eyebrow text-ochre">Shop</h3>
          <ul className="mt-3 space-y-0.5 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className="nav-link inline-block py-1.5 transition-colors hover:text-ochre">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-ochre">Tul Kul</h3>
          <ul className="mt-3 space-y-0.5 text-sm">
            <li>
              <Link href="/about" className="nav-link inline-block py-1.5 transition-colors hover:text-ochre">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/contact" className="nav-link inline-block py-1.5 transition-colors hover:text-ochre">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/cart" className="nav-link inline-block py-1.5 transition-colors hover:text-ochre">
                Cart
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#4a3421] px-6 py-5 text-center text-xs tracking-[0.2em] text-dark-muted sm:px-[8vw]">
        Kashmir · Est. Srinagar — © {new Date().getFullYear()} Tul Kul. All
        rights reserved.
      </div>
    </footer>
  );
}
