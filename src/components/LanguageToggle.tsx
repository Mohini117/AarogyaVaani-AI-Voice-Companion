interface Props {
  lang: "hi-IN" | "en-IN";
  onChange: (lang: "hi-IN" | "en-IN") => void;
}

const LanguageToggle = ({ lang, onChange }: Props) => (
  <div className="flex rounded-xl border border-border bg-card p-1">
    <button
      onClick={() => onChange("hi-IN")}
      className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-all ${
        lang === "hi-IN" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      हिंदी
    </button>
    <button
      onClick={() => onChange("en-IN")}
      className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-all ${
        lang === "en-IN" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      English
    </button>
  </div>
);

export default LanguageToggle;
