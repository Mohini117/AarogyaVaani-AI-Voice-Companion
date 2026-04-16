import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import Benefits from "@/components/Benefits";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <HowItWorks />
    <Benefits />

    {/* CTA */}
    <section className="bg-primary py-16 text-center">
      <div className="container mx-auto px-5">
        <h2 className="mb-3 text-3xl font-bold text-primary-foreground md:text-4xl">
          Ready to Feel Better?
        </h2>
        <p className="mb-8 text-lg text-primary-foreground/80">
          Free. Private. No signup needed.
        </p>
        <Link
          to="/assistant"
          className="inline-flex items-center gap-2 rounded-2xl bg-card px-8 py-4 text-base font-bold text-foreground shadow-card transition-all hover:opacity-90 active:scale-[0.98]"
        >
          <Phone className="h-5 w-5 text-primary" />
          Start Health Chat Now
        </Link>
      </div>
    </section>

    <Footer />
  </div>
);

export default Index;
