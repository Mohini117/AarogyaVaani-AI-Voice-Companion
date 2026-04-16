import { Heart, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isAssistant = location.pathname === "/assistant";

  return (
    <nav className="sticky top-0 z-50 border-b border-border/50 bg-card/80 backdrop-blur-lg">
      <div className="container mx-auto flex items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Heart className="h-4 w-4" />
          </div>
          <span className="text-lg font-bold text-foreground">
            AarogyaVaani
          </span>
        </Link>

        {!isAssistant && (
          <>
            <div className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
              <a href="#how-it-works" className="transition-colors hover:text-foreground">How It Works</a>
              <a href="#benefits" className="transition-colors hover:text-foreground">Benefits</a>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/assistant"
                className="hidden rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 md:inline-flex"
              >
                Start Health Chat
              </Link>
              <button onClick={() => setOpen(!open)} className="p-2 md:hidden">
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </>
        )}

        {isAssistant && (
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            ← Back Home
          </Link>
        )}
      </div>

      {open && !isAssistant && (
        <div className="border-t border-border/50 bg-card px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <a href="#how-it-works" className="text-sm font-medium text-muted-foreground" onClick={() => setOpen(false)}>How It Works</a>
            <a href="#benefits" className="text-sm font-medium text-muted-foreground" onClick={() => setOpen(false)}>Benefits</a>
            <Link to="/assistant" className="mt-2 rounded-xl bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground" onClick={() => setOpen(false)}>
              Start Health Chat
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
