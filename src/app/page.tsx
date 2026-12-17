import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import Certifications from "@/components/Certifications";
import Experience from "@/components/Experience";
import Infocod from "@/components/Infocod";
import SideRails from "@/components/SideRails";
import StudioMarquee from "@/components/StudioMarquee";

export default function Home() {
  return (
    <>
      <Navbar />
      <SideRails />
      <main>
        <Hero />
        <StudioMarquee />
        <Projects />
        <About />
        <Services />
        <Experience />
        <Infocod />
        <Stack />
        <Process />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
