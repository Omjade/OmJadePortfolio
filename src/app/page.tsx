import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import StatusRail from "@/components/StatusRail";
import AnimatedBackground from "@/components/AnimatedBackground";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import BeyondSyllabus from "@/components/BeyondSyllabus";
import Skills from "@/components/Skills";
import Research from "@/components/Research";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <Cursor />
      <AnimatedBackground />
      <Navbar />
      <StatusRail />
      <main className="relative z-10 lg:pl-[72px]">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Education />
        <Skills />
        <BeyondSyllabus />
        <Research />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
