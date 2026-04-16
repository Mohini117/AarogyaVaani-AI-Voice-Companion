import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border/50 bg-card py-10">
    <div className="container mx-auto flex flex-col items-center gap-4 px-5 text-center">
      <Link to="/" className="flex items-center gap-2">
        <Heart className="h-5 w-5 text-primary" />
        <span className="text-lg font-bold text-foreground">AarogyaVaani</span>
      </Link>
      <p className="max-w-md text-sm text-muted-foreground">
        AI-powered health guidance for everyone. Not a replacement for professional medical care.
        In emergencies, always call <strong className="text-destructive">108</strong>.
      </p>
      <p className="text-xs text-muted-foreground/60">
        © {new Date().getFullYear()} AarogyaVaani. Built with care.
      </p>
    </div>
  </footer>
);

export default Footer;
