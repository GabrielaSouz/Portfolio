
import { Asterisk } from "lucide-react";
import Image from "next/image";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#8875B2]">
      <Asterisk size={16} />
      {children}
    </div>
  );
}

export function About() {
    return(
        <section id="about" className="mx-auto grid max-w-7xl gap-16 px-6 py-24 md:px-10 lg:grid-cols-[0.85fr_1.15fr]">

       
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


      
        <div className="py-4">
          <SectionLabel>BEHIND THE CODE</SectionLabel>

          <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            A curious mind with a passion for{" "}
            <span className="font-serif italic text-[#9884BD]">
              creating.
            </span>
          </h2>

          <div className="mt-7 space-y-5 text-sm leading-8 text-[#77727D]">
            <p>
              I'm Gabriela, a Front-End Developer and Systems Analysis
              and Development student. I enjoy combining visual thinking
              with technical problem-solving to build meaningful digital
              experiences.
            </p>

            <p>
              My professional journey started in the Chemistry field,
              where I developed analytical thinking, attention to detail
              and a structured approach to solving problems. These are
              skills I now bring into software development.
            </p>

            <p>
              Today, I'm focused on building responsive websites and
              web applications, continuously improving my knowledge of
              modern technologies and creating solutions that make a
              difference for businesses and users.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-5 border-t border-[#E9E5E9] pt-7">
            <div>
              <p className="text-[9px] font-bold tracking-[0.16em] text-[#9884BD]">
                EDUCATION
              </p>
              <p className="mt-2 text-sm font-semibold">Systems Analysis & Development</p>
              <p className="mt-1 text-xs text-[#8A8490]">In progress · 2026</p>
            </div>
            <div>
              <p className="text-[9px] font-bold tracking-[0.16em] text-[#9884BD]">
                BACKGROUND
              </p>
              <p className="mt-2 text-sm font-semibold">Chemistry & Technology</p>
              <p className="mt-1 text-xs text-[#8A8490]">Analytical mindset</p>
            </div>
          </div>
        </div>
      </section>
    )
}