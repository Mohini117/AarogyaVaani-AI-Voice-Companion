import { Phone } from "lucide-react";

const Navbar = () => (
  <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
    <div className="container mx-auto flex items-center justify-between px-6 py-4">
      <a href="/" className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-hero text-primary-foreground">
          <Phone className="h-4 w-4" />
        </div>
        <span className="font-display text-xl font-bold text-foreground">
          आरोग्यVaani
        </span>
      </a>
      <div className="hidden items-center gap-8 font-body text-sm font-medium text-muted-foreground md:flex">
        <a href="#how-it-works" className="transition-colors hover:text-primary">कैसे काम करता है</a>
        <a href="#stories" className="transition-colors hover:text-primary">लोगों की कहानियाँ</a>
        <a href="#benefits" className="transition-colors hover:text-primary">फायदे</a>
      </div>
      <a
        href="#call-now"
        className="rounded-full bg-gradient-warm px-5 py-2.5 font-body text-sm font-semibold text-accent-foreground shadow-soft transition-transform hover:scale-105"
      >
        📞 Call Now
      </a>
    </div>
  </nav>
);

export default Navbar;
