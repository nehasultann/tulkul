"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/contact";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

/** Floating "chat with us" button, shown on every page after a short scroll. */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The cart already has its own WhatsApp order buttons.
  if (pathname === "/cart") return null;

  return (
    <a
      href={whatsappUrl("Hello Tul Kul! I have a question about your products.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Tul Kul on WhatsApp, ${WHATSAPP_DISPLAY}`}
      className={`group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_12px_30px_rgba(0,0,0,0.25)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:pr-5 sm:bottom-7 sm:right-7 ${
        show ? "translate-y-0 opacity-100 animate-wa-pulse" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <WhatsAppIcon size={26} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-[max-width] duration-500 group-hover:max-w-[140px]">
        Chat with us
      </span>
    </a>
  );
}
