
import { ArrowRight, Database, Code2, Layout, Asterisk } from "lucide-react";
import { FaFigma } from "react-icons/fa";


const services = [
  {
    number: "01",
    icon: Layout,
    title: "Website Development",
    description:
      "Responsive, modern websites designed to present brands, services and businesses online.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Front-End Development",
    description:
      "Functional interfaces built with React, Next.js and TypeScript, with attention to detail.",
  },
  {
    number: "03",
    icon: Database,
    title: "Web Applications",
    description:
      "Dynamic applications with database integration, authentication and practical functionality.",
  },
  {
    number: "04",
    icon: FaFigma,
    title: "UI / UX Design",
    description:
      "Thoughtful layouts, intuitive navigation and interfaces designed around real users.",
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

export default function Services() {
    return (
          <section id="services" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
                <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr]">
        
                  <div>
                    <SectionLabel>WHAT I DO</SectionLabel>
                    <h2 className="mt-7 max-w-sm text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                      Digital solutions, built with purpose.
                    </h2>
                    <p className="mt-6 max-w-sm text-sm leading-7 text-[#817B87]">
                      From the first visual concept to the final line of code,
                      I focus on creating experiences that are useful, intuitive
                      and thoughtfully developed.
                    </p>
                    <a
                      href="#contact"
                      className="mt-8 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#8875B2] hover:gap-4"
                    >
                      HAVE A PROJECT IN MIND? <ArrowRight size={15} />
                    </a>
                  </div>
        
                  <div className="grid gap-0 sm:grid-cols-2">
                    {services.map((service) => (
                      <div
                        key={service.number}
                        className="border-t border-[#E7E2E9] py-7 sm:px-6 sm:odd:border-r sm:odd:pl-0 sm:even:pr-0"
                      >
                        <div className="flex items-center justify-between">
                          <service.icon size={24} className="text-[#9884BD]" />
                          <span className="font-mono text-xs text-[#AAA4AF]">
                            {service.number}
                          </span>
                        </div>
                        <h3 className="mt-6 text-lg font-semibold">{service.title}</h3>
                        <p className="mt-3 max-w-xs text-xs leading-6 text-[#817B87]">
                          {service.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
    )
}