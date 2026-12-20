import Hero from "@/components/sections/Hero";
import Hand from "@/components/sections/Hand";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Exp";
import Projects from "@/components/sections/Proj";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Hand />
      <Skills />
      <Experience />
      <Projects />
      <Footer />
    </main>
  );
}
