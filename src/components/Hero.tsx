import Image from "next/image"
import { ArrowUpRight, Code2 } from "lucide-react"

export default function Hero() {
    return (
         <header className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-16 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pt-24">

        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#E7E1EC] bg-white px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#8E79BA]" />
            <span className="text-[10px] font-semibold tracking-[0.12em] text-[#6D6676]">
              OPEN TO JUNIOR OPPORTUNITIES & FREELANCE
            </span>
          </div>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] md:text-7xl">
            Where design
            <br />
            meets{" "}
            <span className="font-serif font-normal italic text-[#9884BD]">
              code.
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-[#77727D]">
            I'm Gabriela, a Front-End Developer creating thoughtful digital
            experiences through design, technology and code. I turn ideas
            into functional, accessible and responsive web solutions.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#work"
              className="flex items-center gap-3 bg-[#25232A] px-7 py-4 text-[11px] font-semibold tracking-wider text-white transition hover:bg-[#8875B2]"
            >
              EXPLORE MY WORK <ArrowUpRight size={16} />
            </a>
            <a
              href="/Gabriela-CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 border border-[#D9D5DD] bg-transparent px-7 py-4 text-[11px] font-semibold tracking-wider transition hover:border-[#8875B2] hover:text-[#8875B2]"
            >
              VIEW MY CV <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="mt-14 border-t border-[#E9E5E9] pt-7">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.18em] text-[#99939F]">
              CURRENTLY WORKING WITH
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold text-[#625D69]">
              <span>React</span>
              <span>Next.js</span>
              <span>TypeScript</span>
              <span>Tailwind CSS</span>
              <span>Supabase</span>
            </div>
          </div>
        </div>

        {/* CREATIVE HERO COMPOSITION */}
        <div className="relative mx-auto flex h-110 w-full max-w-130 items-center justify-center md:h-135">

    <div className="relative mx-auto w-full max-w-125">

  {/* Quadrado atrás da imagem */}
  <div className="absolute inset-0  bg-[#DCD5E7]" />
 
  {/* Imagem */}
  <Image
    src="/images/gabriela-hero.png"
    alt="Gabriela - Front-End Developer"
    width={500}
    height={500}
    priority
    className="relative z-10 block h-auto w-full object-contain"
    sizes="(max-width: 768px) 100vw, 500px"
  />

</div>


          <div className="absolute bottom-12 left-0 z-20 -rotate-6 border border-[#E8E2EC] bg-white p-4 shadow-xl md:bottom-16">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center bg-[#EAE3F1] text-[#8875B2]">
                <Code2 size={20} />
              </div>
              <div>
                <p className="font-mono text-[10px] text-[#8875B2]">
                  const passion =
                </p>
                <p className="font-mono text-[11px] font-semibold">
                  "building.web"
                </p>
              </div>
            </div>
          </div>

         
        </div>
      </header>
    )
}