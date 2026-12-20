import { ExternalLink } from "lucide-react";
import { config } from "@/lib/config";

export default function Footer() {
    return(
        <footer className="border-t border-[#E9E5E9] px-6 py-9 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 md:flex-row md:items-center">

          <div>
            <p className="text-sm font-bold tracking-[0.12em]">GABRIELA</p>
            <p className="mt-1 text-[9px] tracking-[0.18em] text-[#8A8490]">
              FRONT-END DEVELOPER
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-[10px] font-semibold tracking-wider text-[#716C76]">
            <a href={`mailto:${config.email}`} className="hover:text-[#8875B2]">
              EMAIL
            </a>
            <a href={config.github} target="_blank" rel="noreferrer" className="hover:text-[#8875B2]">
              GITHUB <ExternalLink size={11} className="inline" />
            </a>
            <a href={config.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#8875B2]">
              LINKEDIN <ExternalLink size={11} className="inline" />
            </a>
            <a href="/privacidade" className="hover:text-[#8875B2]">
              PRIVACIDADE
            </a>
            <a href="/termos" className="hover:text-[#8875B2]">
              TERMOS
            </a>
          </div>

          <p className="text-[10px] text-[#99939F]">
            © 2026 Gabriela. Designed & developed with care.
          </p>
        </div>
      </footer>
    )
}