const Footer = () => (
  <footer className="border-t border-border/60 py-10">
    <div className="container mx-auto px-6 text-center">
      <p className="font-display text-xl font-bold text-primary">AarogyaVaani</p>
      <p className="mt-2 font-body text-sm text-muted-foreground">
        Voice-first AI health guidance for rural India. A reusable blueprint for inclusive AI at scale.
      </p>
      <p className="mt-4 font-body text-xs text-muted-foreground/60">
        © {new Date().getFullYear()} AarogyaVaani. Built for impact, not complexity.
      </p>
    </div>
  </footer>
);

export default Footer;
