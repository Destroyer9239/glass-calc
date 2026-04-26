import VideoScrub from "@/components/VideoScrub";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <VideoScrub />
      <NavBar />
      <main>
        <Hero />
        <BentoGrid />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
