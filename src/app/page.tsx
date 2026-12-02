

import Hero from "@/components/Hero";
import Strip from "@/components/Strip";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import { About } from "@/components/About";
import Technology from "@/components/Technology";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function Portfolio() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FAF9F8] text-[#25232A]">
      <Header />
      <Hero />
      <Strip />
      <Services />
      <Projects />
      <About />
      <Technology />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}
