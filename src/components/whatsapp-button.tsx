"use client"

import { FaWhatsapp } from "react-icons/fa";
import { config } from "@/lib/config"

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${config.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 hover:bg-[#20BD5A] hover:shadow-xl md:bottom-10 md:right-10"
      aria-label="Contact via WhatsApp"
    >
      <FaWhatsapp size={28} />
    </a>
  )
}
