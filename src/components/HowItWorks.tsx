import { motion } from "framer-motion";
import { Mic, MessageCircle, HeartPulse } from "lucide-react";

const steps = [
  {
    icon: Mic,
    step: "1",
    title: "Speak or Type",
    titleHi: "बोलें या लिखें",
    desc: "Tell us how you feel — in Hindi or English. Use your voice or keyboard.",
  },
  {
    icon: MessageCircle,
    step: "2",
    title: "Get Advice",
    titleHi: "सलाह पाएं",
    desc: "Our AI health guide gives you clear, simple advice in your language — instantly.",
  },
  {
    icon: HeartPulse,
    step: "3",
    title: "Feel Better",
    titleHi: "बेहतर महसूस करें",
    desc: "Follow the guidance. For serious symptoms, we'll tell you to visit a doctor or call 108.",
  },
];

const HowItWorks = () => (
  <section id="how-it-works" className="bg-secondary/50 py-16 md:py-24">
    <div className="container mx-auto px-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 text-center"
      >
        <h2 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">
          How It Works
        </h2>
        <p className="text-muted-foreground">Simple as making a phone call</p>
      </motion.div>

      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="relative rounded-2xl bg-card p-7 shadow-soft"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground text-lg font-bold">
                {s.step}
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.titleHi}</p>
              </div>
            </div>
            <p className="leading-relaxed text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
