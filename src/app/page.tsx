import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Qualifications from "@/components/Qualifications";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Qualifications />
      <ContactSection />
      <Footer />
    </main>
  );
}
