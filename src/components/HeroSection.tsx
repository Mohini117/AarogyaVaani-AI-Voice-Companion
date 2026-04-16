import { motion } from "framer-motion";
import { Phone, Globe, Clock, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => (
  <section className="relative overflow-hidden py-16 md:py-24">
    <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
    <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-accent/5 blur-3xl" />

    <div className="container mx-auto px-5">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl text-center"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          <Phone className="h-4 w-4" />
          Voice-First Health AI
        </div>

        <h1 className="mb-5 text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Your Health Guide,{" "}
          <span className="text-primary">One Call Away</span>
        </h1>

        <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Get trusted health advice in <strong>Hindi</strong> or <strong>English</strong>.
          No app needed. No internet needed. Just speak naturally — type or use your voice.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/assistant"
            className="inline-flex items-center gap-2 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-card transition-all hover:opacity-90 active:scale-[0.98]"
          >
            <Phone className="h-5 w-5" />
            Start Health Chat
          </Link>
          <Link
            to="/assistant"
            className="inline-flex items-center gap-2 rounded-2xl bg-accent px-8 py-4 text-base font-bold text-accent-foreground shadow-card transition-all hover:opacity-90 active:scale-[0.98]"
          >
            🎤 बात करें — Speak Now
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mx-auto mt-16 grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4"
      >
        {[
          { icon: Phone, label: "No App Needed" },
          { icon: Globe, label: "Hindi & English" },
          { icon: Clock, label: "Instant Reply" },
          { icon: Shield, label: "Safe & Private" },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-2 rounded-2xl bg-card p-5 shadow-soft">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <item.icon className="h-5 w-5" />
            </div>
            <span className="text-center text-sm font-semibold text-foreground">{item.label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
