import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import ServicesSection from "@/components/ServicesSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <main className="overflow-hidden">
    <Navbar />
    <HeroSection />
    <AboutSection />
    <FacilitiesSection />
    <ServicesSection />
    <CTASection />
    <Footer />
  </main>
);

export default Index;
