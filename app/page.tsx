import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import JourneySection from "@/components/JourneySection";
import ReviewsSection from "@/components/ReviewsSection";
import Gallery from "@/components/Gallery";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <StatsBar />

      <AboutSection />

      <ServicesSection />

      <JourneySection />

      <ReviewsSection />

      <Gallery />

      <ContactSection />

      <Footer />

      <WhatsAppButton />
    </>
  );
}