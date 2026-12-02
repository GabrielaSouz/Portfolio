
import { Asterisk } from "lucide-react";

const process = [
  {
    number: "01",
    title: "Understand",
    description: "Understanding the project, its goals and the people who will use it.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description: "Organizing the structure, user experience and visual direction.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Building responsive interfaces and implementing the required features.",
  },
  {
    number: "04",
    title: "Test & Deliver",
    description: "Reviewing performance, usability and responsiveness before delivery.",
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


export default function Process() {
    return(
         <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <SectionLabel>HOW I WORK</SectionLabel>
            <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
              From concept to{" "}
              <span className="font-serif italic text-[#9884BD]">creation.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#817B87]">
            A structured approach that helps turn ideas into functional and thoughtful
            digital products.
          </p>
        </div>

        {/* Container relativo para segurar a linha de conexão */}
        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Linha contínua no desktop: posicionada na metade da altura da bolinha (h-12 -> top-6) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-[#DED9E2]"
          />

          {process.map((step, index) => (
            <div key={step.number} className="relative flex flex-col">
              <div className="flex items-center">
                {/* Círculo com fundo sólido e ring para dar respiro da linha */}
                <p className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F1EEF4] font-mono text-sm font-medium text-[#9884BD] ring-4 ring-white">
                  {step.number}
                </p>

                {/* Linha conectora para mobile/tablet (onde os itens ficam empilhados ou em 2 colunas) */}
                {index !== process.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="ml-4 h-px flex-1 bg-[#DED9E2] lg:hidden"
                  />
                )}
              </div>

              <h3 className="mt-7 text-xl font-semibold">{step.title}</h3>
              <p className="mt-4 text-xs leading-7 text-[#817B87]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    )
}