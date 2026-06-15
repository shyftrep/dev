import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Startseite" },
  { to: "/ueber-mich", label: "Über Mich" },
  { to: "/hyla-est-defender", label: "HYLA EST Defender" },
  { to: "/karriere", label: "Karriere" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "glass-nav" : "bg-transparent"
      )}
    >
      <div className="container-wide flex h-16 md:h-20 items-center justify-between">
        <Link to="/" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background">
            <span className="font-display text-lg leading-none">H</span>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base tracking-tight">Jasmin Harb</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">HYLA · Münsterland</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "relative text-[13px] tracking-wide transition-colors duration-300",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )
              }
            >
              {({ isActive }) => (
                <span className="relative">
                  {item.label}
                  <span className={cn(
                    "absolute -bottom-1 left-1/2 h-px -translate-x-1/2 bg-accent transition-all duration-500",
                    isActive ? "w-6" : "w-0"
                  )} />
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild variant="gold" size="sm" className="hidden md:inline-flex">
            <Link to="/termin">Termin buchen</Link>
          </Button>
          <button
            aria-label="Menü"
            onClick={() => setOpen(!open)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/60"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div className={cn(
        "lg:hidden overflow-hidden transition-all duration-500",
        open ? "max-h-[80vh]" : "max-h-0"
      )}>
        <div className="glass-nav border-t border-border">
          <nav className="container-wide flex flex-col py-6">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => cn(
                  "py-3 font-display text-2xl tracking-tight",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {item.label}
              </NavLink>
            ))}
            <Button asChild variant="gold" className="mt-6 self-start">
              <Link to="/termin">Termin buchen</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
