import { motion } from "framer-motion";
import { Shield, Layers, RefreshCw, Zap } from "lucide-react";

const principles = [
  {
    icon: Shield,
    title: "Grounded, Never Generative",
    text: "Every response is anchored to retrieved, verified knowledge. The LLM communicates medicine — it doesn't invent it.",
  },
  {
    icon: Zap,
    title: "Voice Is a Constraint",
    text: "Under 3 sentences, no jargon, no markdown. max_output_tokens=150 and temperature=0.4 enforce phone-appropriate brevity.",
  },
  {
    icon: RefreshCw,
    title: "Design for the Second Call",
    text: "Dual Qdrant collections: one for knowledge, one for user state. The phone number becomes a persistent identity.",
  },
  {
    icon: Layers,
    title: "Fail Gracefully, Always",
    text: "A crash on voice means silence. Every function has a fallback. Profile saves are non-blocking — core guidance always delivers.",
  },
];

const Philosophy = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block font-body text-sm font-semibold uppercase tracking-widest text-accent">
            Build Philosophy
          </span>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Senior Engineering Principles
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl bg-card p-6 shadow-soft"
            >
              <div className="mb-4 inline-flex rounded-xl bg-accent/10 p-3 text-accent">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-display text-base font-bold text-foreground">{p.title}</h3>
              <p className="font-body text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
