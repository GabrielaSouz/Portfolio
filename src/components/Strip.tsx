import { Monitor, Layers3, Smartphone } from "lucide-react";

export default function Strip() {
    return(
         <section className="border-y border-[#E9E5E9] bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 md:grid-cols-3 md:px-10">
          <div className="flex items-center gap-4">
            <Monitor className="text-[#9884BD]" size={23} />
            <div>
              <p className="text-xs font-bold">Responsive Websites</p>
              <p className="mt-1 text-[11px] text-[#8A8590]">Built for every screen</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Layers3 className="text-[#9884BD]" size={23} />
            <div>
              <p className="text-xs font-bold">Modern Development</p>
              <p className="mt-1 text-[11px] text-[#8A8590]">Scalable web solutions</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Smartphone className="text-[#9884BD]" size={23} />
            <div>
              <p className="text-xs font-bold">User-centered Design</p>
              <p className="mt-1 text-[11px] text-[#8A8590]">Clear and intuitive experiences</p>
            </div>
          </div>
        </div>
      </section>
    )
}