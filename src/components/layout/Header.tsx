import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../../constants/navigation";
import { useMobileNav, useScrollToSection } from "../../hooks/useMobileNav";
import { Button } from "../ui/Button";
import { Logo } from "./Logo";

interface HeaderProps {
  onBookSurvey: () => void;
  activeSection?: string;
}

export function Header({ onBookSurvey, activeSection = "home" }: HeaderProps) {
  const { isOpen, close, toggle } = useMobileNav();
  const scrollTo = useScrollToSection();

  const handleNavClick = (href: string) => {
    scrollTo(href);
    close();
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-cream-muted/60 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}>
            <Logo />
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`relative text-sm font-medium transition-colors hover:text-olive ${
                    isActive ? "text-olive" : "text-charcoal-light"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-terracotta" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              size="sm"
              onClick={onBookSurvey}
              className="hidden sm:inline-flex"
            >
              Book a Survey
            </Button>
            <button
              onClick={toggle}
              className="rounded-xl p-2 text-charcoal transition-colors hover:bg-cream-dark md:hidden"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!isOpen}
      >
        <div
          className={`absolute inset-0 bg-charcoal/30 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={close}
        />
        <nav
          className={`absolute top-0 right-0 h-full w-72 max-w-[85vw] bg-cream shadow-2xl transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-cream-muted p-4">
            <Logo compact />
            <button
              onClick={close}
              className="rounded-xl p-2 hover:bg-cream-dark"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-col gap-1 p-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="rounded-xl px-4 py-3 text-base font-medium text-charcoal transition-colors hover:bg-cream-dark"
              >
                {link.label}
              </a>
            ))}
            <Button onClick={() => { onBookSurvey(); close(); }} className="mt-4 w-full">
              Book a Survey
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
