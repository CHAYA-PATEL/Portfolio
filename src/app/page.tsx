import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Qualifications from "@/components/Qualifications";
import ExperienceSection from "@/components/ExperienceSection";
// import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Qualifications />
      <ExperienceSection />
      {/* <ProjectsSection /> */}
      <ContactSection />
    </main>
  );
}
