import { Asterisk, ArrowUpRight } from "lucide-react";

export default function Header() {
    return (
              <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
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
        
                <div className="hidden items-center gap-8 text-[11px] font-semibold tracking-wider text-[#69656E] md:flex">
                  <a href="#work" className="transition hover:text-[#8875B2]">WORK</a>
                  <a href="#services" className="transition hover:text-[#8875B2]">SERVICES</a>
                  <a href="#about" className="transition hover:text-[#8875B2]">ABOUT</a>
                  <a href="#contact" className="transition hover:text-[#8875B2]">CONTACT</a>
                </div>
        
                <a
                  href="#contact"
                  className="flex items-center gap-2 bg-[#25232A] px-5 py-3 text-[10px] font-semibold tracking-wider text-white transition hover:bg-[#8875B2]"
                >
                  LET'S TALK <ArrowUpRight size={14} />
                </a>
              </nav>
    )
}