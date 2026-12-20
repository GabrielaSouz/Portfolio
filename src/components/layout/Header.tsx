"use client"

import { useState } from "react"
import { Asterisk, ArrowUpRight, X, Menu } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { href: "#work", label: "WORK" },
    { href: "#services", label: "SERVICES" },
    { href: "#about", label: "ABOUT" },
    { href: "#contact", label: "CONTACT" },
  ]

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false)
    // Smooth scroll to section
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <>
      <nav className="fixed left-0 right-0 top-0 z-50 mx-auto flex max-w-7xl items-center justify-between bg-[#FAF9F8]/95 px-6 py-6 backdrop-blur-sm md:px-10">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9E2F2] text-[#8875B2]">
            <Asterisk size={26} />
          </div>
          <div>
            <p className="text-sm font-bold tracking-[0.12em]">Gabi de Souza</p>
            <p className="text-[9px] tracking-[0.18em] text-[#85818B]">
              WEB DEVELOPER
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 text-[11px] font-semibold tracking-wider text-[#69656E] md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-[#8875B2]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Desktop CTA Button */}
          <a
            href="#contact"
            className="hidden items-center gap-2 bg-[#25232A] px-5 py-3 text-[10px] font-semibold tracking-wider text-white transition hover:bg-[#8875B2] md:flex"
          >
            LET'S TALK <ArrowUpRight size={14} />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E9E2F2] text-[#8875B2] transition hover:bg-[#D8D0E8] md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#FAF9F8] md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-6 py-6">
            <div className="flex items-center justify-between">
              <a href="#" className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9E2F2] text-[#8875B2]">
                  <Asterisk size={26} />
                </div>
                <div>
                  <p className="text-sm font-bold tracking-[0.12em]">Gabi de Souza</p>
                  <p className="text-[9px] tracking-[0.18em] text-[#85818B]">
                    WEB DEVELOPER
                  </p>
                </div>
              </a>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E9E2F2] text-[#8875B2] transition hover:bg-[#D8D0E8]"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="mt-12 flex flex-col items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-2xl font-semibold text-[#25232A] transition hover:text-[#8875B2]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-12">
              <a
                href="#contact"
                onClick={() => handleNavClick("#contact")}
                className="flex items-center justify-center gap-2 bg-[#25232A] px-6 py-4 text-[11px] font-semibold tracking-wider text-white transition hover:bg-[#8875B2]"
              >
                LET'S TALK <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}