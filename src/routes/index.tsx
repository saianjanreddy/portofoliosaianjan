import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Education } from "@/components/portfolio/Education";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import {
  Certifications,
  Achievements,
  Resume,
} from "@/components/portfolio/CertsAchievementsResume";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { ScrollProgress } from "@/components/portfolio/ScrollProgress";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "C. Saia Anjana Reddy — Aspiring Full Stack Developer & Software Engineer" },
      {
        name: "description",
        content:
          "Portfolio of C. Saia Anjana Reddy — B.Tech CSE student building innovative software through clean code, creativity, and continuous learning.",
      },
      {
        property: "og:title",
        content: "C. Saia Anjana Reddy — Aspiring Full Stack Developer",
      },
      {
        property: "og:description",
        content:
          "Aspiring Full Stack Developer & Software Engineer. Explore projects, skills, and get in touch.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Achievements />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
