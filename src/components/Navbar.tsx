import { Phone } from "lucide-react";

const Navbar = () => (
  <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
    <div className="container mx-auto flex items-center justify-between px-6 py-4">
      <a href="/" className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-hero text-primary-foreground">
          <Phone className="h-4 w-4" />
        </div>
        <span className="font-display text-lg font-bold text-foreground">AarogyaVaani</span>
      </a>
      <div className="hidden items-center gap-8 font-body text-sm font-medium text-muted-foreground md:flex">
        <a href="#how-it-works" className="transition-colors hover:text-primary">How It Works</a>
        <a href="#architecture" className="transition-colors hover:text-primary">Architecture</a>
      </div>
    </div>
  </nav>
);

export default Navbar;
