

import Image from "next/image";
import { Asterisk, ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Doce Paraíso",
    category: "BUSINESS WEBSITE",
    description:
      "A digital presence for a confectionery brand, focused on visual identity, product presentation and user experience.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    type: "CLIENT PROJECT",
    image: "/images/doce-paraiso.png",
    accent: "text-[#59271C]",
    preview: "DOCE PARAÍSO",
    status: "PROJECT PREVIEW",
    link: "https://www.fabricadoceparaiso.com.br/",
  },
  {
    number: "02",
    name: "Debora Pazoti Pilates",
    category: "SERVICE WEBSITE",
    description:
      "A responsive website designed to communicate services, build trust and make contact easier for potential clients.",
    technologies: ["React", "Tailwind CSS", "Lucide-React"],
    type: "CLIENT PROJECT",
    theme: "bg-[#DDECE7]",
    accent: "text-[#064F4B]",
    preview: "DEBORA PAZOTI",
    status: "PROJECT PREVIEW",
    image: "/images/deborapazoti.png",
    link: "http://deborapazoti.com.br/",
  },
  {
    number: "03",
    name: "Ma Che Bonta",
    category: "BUSINESS WEBSITE",
    description:
      "A website for an Italian food brand, showcasing products and brand story with an elegant design.",
    technologies: ["Next-Auth", "React", "MongoDB"],
    type: "CLIENT PROJECT",
    theme: "bg-[#E4DDF2]",
    accent: "text-[#69558E]",
    preview: "MA CHE BONTA",
    status: "PROJECT PREVIEW",
    image: "/images/machebonta.png",
    link: "https://www.machebonta.com/",
  },
  {
    number: "04",
    name: "Sirius Sustainability",
    category: "BUSINESS WEBSITE",
    description:
      "A corporate website focused on sustainability solutions, presenting services and environmental impact initiatives.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    type: "CLIENT PROJECT",
    theme: "bg-[#E6E5E1]",
    accent: "text-[#44443E]",
    preview: "SIRIUS",
    status: "PROJECT PREVIEW",
    image: "/images/sirius.png",
    link: "https://sirius-sustainability.vercel.app/",
  },
  {
    number: "05",
    name: "Sugar & Spice Menu",
    category: "WEB APPLICATION",
    description:
      "A study project creating an interactive menu interface, exploring modern UI patterns and component design.",
    technologies: ["React", "TypeScript", "Supabase"],
    type: "STUDY PROJECT",
    theme: "bg-[#E9DFE9]",
    accent: "text-[#775D78]",
    preview: "SUGAR & SPICE",
    status: "PROJECT PREVIEW",
    image: "/images/sugar-spice.png",
    link: "https://menu-sugar-spice.vercel.app/",
  },
  {
    number: "06",
    name: "Calu",
    category: "BUSINESS WEBSITE",
    description:
      "A website for a Brazilian cheese bread brand, highlighting products and brand identity with a modern approach.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    type: "CLIENT PROJECT",
    theme: "bg-[#E2E5EF]",
    accent: "text-[#566080]",
    preview: "CALU",
    status: "PROJECT PREVIEW",
    image: "/images/calu.png",
    link: "https://www.calubraziliancheesebread.com/",
  },
];


function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#8875B2]">
      <Asterisk size={16} />
      {children}
    </div>
  );
}


export default function Projects() {
    return(
          <section id="work" className="bg-[#F1EEF4] py-24">
                <div className="mx-auto max-w-7xl px-6 md:px-10">
        
                  <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                      <SectionLabel>SELECTED WORK</SectionLabel>
                      <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
                        Ideas into <span className="font-serif italic text-[#9884BD]">reality.</span>
                      </h2>
                      <p className="mt-4 max-w-lg text-sm leading-7 text-[#817B87]">
                        A selection of websites and applications that reflect my
                        approach to design, development and problem-solving.
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold tracking-widest text-[#8A8491]">
                      06 PROJECTS / PORTFOLIO
                    </span>
                  </div>
        
                  <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                      <a
                        key={project.number}
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="group "
                      >
                        <div
                          className="relative overflow-hidden "
                        >
                          <Image
                            src={project.image}
                            alt={project.name}
                            width={500}
                            height={300}
                            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
        
                          <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#25232A] transition group-hover:bg-[#25232A] group-hover:text-white">
                            <ArrowUpRight size={17} />
                          </span>
                        </div>
        
                        <div className="px-5 py-6 bg-[#FAF9F8] transition hover:shadow-lg">
                        <div className="mt-5 flex items-center justify-between">
                          <span className="text-[9px] font-bold tracking-[0.16em] text-[#9884BD]">
                            {project.category}
                          </span>
                          <span className="text-[9px] tracking-wider text-[#99939F]">
                            {project.type}
                          </span>
                        </div>
        
                        <h3 className="mt-3 text-xl font-semibold">{project.name}</h3>
                        <p className="mt-3 text-xs leading-6 text-[#817B87]">
                          {project.description}
                        </p>
        
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="border border-[#DED8E4] bg-white/60 px-3 py-1.5 text-[9px] font-medium text-[#6E6876]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      </a>
                    ))}
                  </div>
        
                </div>
              </section>
    )
}