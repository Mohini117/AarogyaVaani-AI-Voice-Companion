import { Thermometer, Brain, Wind, Droplets, Baby, Heart } from "lucide-react";

const symptoms = [
  { icon: Thermometer, label: "Fever", labelHi: "बुखार" },
  { icon: Brain, label: "Headache", labelHi: "सिर दर्द" },
  { icon: Wind, label: "Cold / Cough", labelHi: "सर्दी / खांसी" },
  { icon: Droplets, label: "Stomach Pain", labelHi: "पेट दर्द" },
  { icon: Baby, label: "Child Sick", labelHi: "बच्चा बीमार" },
  { icon: Heart, label: "Chest Pain", labelHi: "सीने में दर्द" },
];

interface Props {
  onSelect: (text: string) => void;
  disabled?: boolean;
}

const QuickSymptoms = ({ onSelect, disabled }: Props) => (
  <div className="flex flex-wrap justify-center gap-2">
    {symptoms.map((s) => (
      <button
        key={s.label}
        onClick={() => onSelect(`I have ${s.label.toLowerCase()}`)}
        disabled={disabled}
        className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground shadow-soft transition-all hover:border-primary hover:bg-primary/5 active:scale-95 disabled:opacity-50"
      >
        <s.icon className="h-4 w-4 text-primary" />
        <span>{s.label}</span>
        <span className="text-muted-foreground">/ {s.labelHi}</span>
      </button>
    ))}
  </div>
);

export default QuickSymptoms;
