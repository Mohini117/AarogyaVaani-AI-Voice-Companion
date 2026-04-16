import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import heroImage from "@/assets/hero-illustration.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Decorative circles */}
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/5" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/10" />

      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 font-body text-sm font-medium text-primary">
              Voice-First Health AI
            </span>
            <h1 className="mb-6 font-display text-4xl font-800 leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Health guidance for{" "}
              <span className="text-gradient-primary">every voice,</span>{" "}
              every language
            </h1>
            <p className="mb-8 max-w-lg font-body text-lg leading-relaxed text-muted-foreground">
              AarogyaVaani is an AI health companion you reach by simply making a phone call. 
              No smartphone needed. No app. No internet. Just your voice — in Hindi or English.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-hero px-7 py-3.5 font-body font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105"
              >
                <Phone className="h-5 w-5" />
                See How It Works
              </a>
              <a
                href="#architecture"
                className="inline-flex items-center gap-2 rounded-full border-2 border-primary/20 px-7 py-3.5 font-body font-semibold text-primary transition-colors hover:bg-primary/5"
              >
                Explore Architecture
              </a>
            </div>

            {/* Stats row */}
            <div className="mt-12 flex gap-10">
              {[
                { value: "650M+", label: "Rural Indians underserved" },
                { value: "<5s", label: "Response time" },
                { value: "2", label: "Languages supported" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="font-body text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex justify-center"
          >
            {/* Pulsing ring behind */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-72 w-72 animate-pulse-ring rounded-full bg-accent/20 md:h-96 md:w-96" />
            </div>
            <img
              src={heroImage}
              alt="Rural Indian woman using a phone for health guidance"
              className="relative z-10 w-full max-w-md rounded-3xl shadow-card"
              width={1280}
              height={768}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
