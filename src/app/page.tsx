import PageShell from "@/components/layout/PageShell";
import HeroSection from "@/components/sections/HeroSection";
import ClientsSection from "@/components/sections/ClientsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProductsSection from "@/components/sections/ProductsSection";
import FoundersSection from "@/components/sections/FoundersSection";
import AboutSection from "@/components/sections/AboutSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <PageShell>
      <HeroSection />
      <ClientsSection />
      <ServicesSection />
      <ProductsSection />
      {/* <FoundersSection /> */}
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </PageShell>
  );
}
