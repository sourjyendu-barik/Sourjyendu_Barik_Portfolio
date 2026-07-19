import { useState, useEffect } from "react";
import { Code2, X, Grid } from "lucide-react";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavigate, activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Work", href: "work" },
    { label: "Tech Stack", href: "tech-stack" },
    // { label: "Philosophy", href: "philosophy" },
    { label: "Contact", href: "contact" },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-border-subtle h-16"
          : "bg-transparent h-20"
      }`}
    >
      <div className="max-w-[1200px] h-full mx-auto px-6 flex justify-between items-center">
        {/* Brand Logo */}
        {/* <button
          id="brand-logo-btn"
          onClick={() => handleLinkClick('hero')}
          className="font-sans text-xl md:text-2xl font-bold tracking-tighter text-primary cursor-pointer hover:opacity-80 transition-opacity"
        >
          SOURJYENDU
        </button> */}
        <button
          id="brand-logo-btn"
          onClick={() => handleLinkClick("hero")}
          className="w-11 h-11 rounded-xl bg-black text-white flex items-center justify-center hover:scale-105 transition-transform"
        >
          <Code2 size={22} />
        </button>
        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              id={`nav-link-${item.href}`}
              key={item.href}
              onClick={() => handleLinkClick(item.href)}
              className={`font-sans text-xs uppercase tracking-widest font-semibold transition-all duration-200 cursor-pointer pb-1 border-b-2 hover:text-primary ${
                activeSection === item.href
                  ? "border-primary text-primary"
                  : "border-transparent text-secondary"
              }`}
            >
              {item.label}
            </button>
          ))}
          {/* <button
            id="nav-cta-btn"
            onClick={() => handleLinkClick("contact")}
            className="px-5 py-2.5 bg-primary text-white text-xs font-semibold uppercase tracking-widest rounded-lg hover:bg-opacity-85 active:scale-[0.98] transition-all cursor-pointer"
          >
            Hire Me
          </button> */}
        </nav>
        {/* Mobile Navigation Trigger */}
        <button
          id="mobile-nav-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-primary hover:bg-surface-container rounded-lg transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Grid size={20} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div
          id="mobile-dropdown"
          className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-lg border-b border-border-subtle shadow-lg py-6 px-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          {navItems.map((item) => (
            <button
              id={`mobile-nav-link-${item.href}`}
              key={item.href}
              onClick={() => handleLinkClick(item.href)}
              className={`font-sans text-sm uppercase tracking-wider font-semibold text-left py-2.5 px-3 rounded-lg transition-colors ${
                activeSection === item.href
                  ? "bg-surface-container text-primary font-bold"
                  : "text-secondary hover:bg-surface-container-low"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            id="mobile-nav-cta-btn"
            onClick={() => handleLinkClick("contact")}
            className="w-full mt-2 py-3 bg-primary text-white text-xs font-semibold uppercase tracking-widest rounded-lg hover:bg-opacity-90 transition-opacity text-center"
          >
            Get in Touch
          </button>
        </div>
      )}
    </header>
  );
}
