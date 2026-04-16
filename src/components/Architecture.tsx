import { motion } from "framer-motion";
import { Mic, Database, Brain, Globe } from "lucide-react";

const pillars = [
  {
    icon: Mic,
    title: "Voice Interface — Vapi",
    description:
      "Handles telephony, speech-to-text, and text-to-speech. The user gets a seamless conversation over any basic phone network.",
  },
  {
    icon: Database,
    title: "Knowledge Retrieval — Qdrant",
    description:
      "RAG-powered vector search retrieves verified health data before any response is generated. No hallucinated medical advice.",
  },
  {
    icon: Brain,
    title: "Persistent Memory — Qdrant",
    description:
      "Caller history, preferences, and past symptoms are stored as vector profiles. Every return call is personalized and contextual.",
  },
  {
    icon: Globe,
    title: "Multilingual AI — Gemini",
    description:
      "Auto-detects Hindi or English, responds in simple jargon-free vocabulary. Constrained to under 3 sentences for phone delivery.",
  },
];

const Architecture = () => {
  return (
    <section id="architecture" className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 bg-gradient-hero opacity-[0.03]" />
      <div className="container relative mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block font-body text-sm font-semibold uppercase tracking-widest text-accent">
            Engineered for Impact
          </span>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Four Technical Pillars
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-muted-foreground">
            A grounded architecture where the LLM communicates — never diagnoses. Knowledge is retrieved, responses are constrained, and every caller builds a relationship.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex gap-5 rounded-2xl border border-border/60 bg-card/80 p-6 backdrop-blur-sm transition-shadow hover:shadow-card"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-gradient-hero group-hover:text-primary-foreground">
                <pillar.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="mb-1.5 font-display text-lg font-bold text-foreground">{pillar.title}</h3>
                <p className="font-body text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Architecture;
