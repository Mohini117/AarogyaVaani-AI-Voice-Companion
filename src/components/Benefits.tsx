import { motion } from "framer-motion";
import { Shield, Zap, Users, Globe, Heart, Lock } from "lucide-react";

const benefits = [
  { icon: Zap, title: "Instant Answers", titleHi: "तुरंत जवाब", desc: "Get health guidance in seconds, not hours." },
  { icon: Globe, title: "Hindi & English", titleHi: "हिंदी और अंग्रेजी", desc: "Speak in the language you're most comfortable with." },
  { icon: Users, title: "For Everyone", titleHi: "सभी के लिए", desc: "No smartphone needed. No internet. Just your voice." },
  { icon: Shield, title: "Safe Advice", titleHi: "सुरक्षित सलाह", desc: "We never diagnose. We guide you and suggest seeing a doctor." },
  { icon: Heart, title: "Caring & Warm", titleHi: "प्यार भरी देखभाल", desc: "Like talking to a trusted health worker who remembers you." },
  { icon: Lock, title: "Private", titleHi: "निजी", desc: "Your health conversations stay between you and AarogyaVaani." },
];

const Benefits = () => (
  <section id="benefits" className="py-16 md:py-24">
    <div className="container mx-auto px-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 text-center"
      >
        <h2 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">
          Why People Trust Us
        </h2>
        <p className="text-muted-foreground">Built for real people with real health needs</p>
      </motion.div>

      <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl bg-card p-6 shadow-soft transition-shadow hover:shadow-card"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <b.icon className="h-5 w-5" />
            </div>
            <h3 className="mb-0.5 font-bold text-foreground">{b.title}</h3>
            <p className="mb-2 text-sm text-primary">{b.titleHi}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Benefits;
