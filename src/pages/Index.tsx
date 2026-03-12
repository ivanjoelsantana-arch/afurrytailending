import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import ServicesSection from "@/components/ServicesSection";
import CTASection from "@/components/CTASection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";

const Index = () => (
  <main className="overflow-hidden">
    <Navbar />
    <HeroSection />
    <AboutSection />
    <FacilitiesSection />
    <ServicesSection />
    <TestimonialsSection />
    <CTASection />
    <Footer />
  </main>
);

export default Index;
