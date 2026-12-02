
import { Asterisk } from "lucide-react";

const technologies = [
  {
    category: "FRONT-END",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "BACK-END & DATABASE",
    items: ["Node.js", "Supabase", "PostgreSQL", "MongoDB"],
  },
  {
    category: "DESIGN & TOOLS",
    items: ["Figma", "Git", "GitHub", "Vercel"],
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

export default function Technology() {
    return(
         <section className="bg-[#25232A] py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">

          <div>
            <SectionLabel>TOOLS & TECHNOLOGIES</SectionLabel>
            <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              The tools behind the{" "}
              <span className="font-serif italic text-[#B8A6D8]">
                ideas.
              </span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-[#B7B2BE]">
              Technologies I use to design, build and develop modern
              web experiences, from the interface to the database.
            </p>
          </div>

          <div>
            {technologies.map((group) => (
              <div key={group.category} className="border-t border-white/15 py-7">
                <p className="mb-5 text-[10px] font-bold tracking-[0.18em] text-[#B8A6D8]">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-white/15 px-4 py-3 text-xs text-[#E6E1EB] transition hover:border-[#B8A6D8] hover:bg-white/5"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
}