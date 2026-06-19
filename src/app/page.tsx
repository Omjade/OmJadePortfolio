import Navbar from "@/components/Navbar";
import StatusRail from "@/components/StatusRail";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <StatusRail />
      <main className="lg:ml-20">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Writing />
        <Contact />
      </main>
    </>
  );
}
