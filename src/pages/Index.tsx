import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import Architecture from "@/components/Architecture";
import Philosophy from "@/components/Philosophy";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <HowItWorks />
    <Architecture />
    <Philosophy />
    <Footer />
  </div>
);

export default Index;
