import { motion } from "framer-motion";
import { Phone, MessageSquare, Heart } from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Make a Call",
    description: "Dial in from any basic phone. No smartphone, app, or internet needed on your end.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: MessageSquare,
    title: "Speak Naturally",
    description: "Describe your symptoms in Hindi or English. The AI understands conversational, everyday language.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Heart,
    title: "Get Guidance",
    description: "Receive warm, accurate health advice spoken back in your language — in under 5 seconds.",
    color: "bg-primary/10 text-primary",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block font-body text-sm font-semibold uppercase tracking-widest text-accent">
            Simple by Design
          </span>
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            How AarogyaVaani Works
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative rounded-2xl bg-card p-8 shadow-soft"
            >
              <div className="absolute -top-5 left-8 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-warm font-body text-lg font-bold text-accent-foreground">
                {i + 1}
              </div>
              <div className={`mb-5 mt-4 inline-flex rounded-xl p-3 ${step.color}`}>
                <step.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-display text-xl font-bold text-foreground">{step.title}</h3>
              <p className="font-body leading-relaxed text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
