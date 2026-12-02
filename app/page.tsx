import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WorkSection } from "@/components/WorkSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { ViewTransition } from "react";

export default function Home() {
  return (
    <>
      <Nav />
      <ViewTransition enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
        exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }} default="none">
      <main>
        <Hero />
        <WorkSection />
        <ServicesSection />
        <ExperienceSection />
      </main>
      </ViewTransition>
      <Footer />
    </>
  );
}
