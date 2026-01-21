import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container-narrow mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex flex-col">
            <span
              className={`font-display text-xl md:text-2xl font-bold transition-colors duration-300 ${
                isScrolled ? "text-primary" : "text-primary-foreground"
              }`}
            >
              West London Gardeners
            </span>
            <span
              className={`text-xs hidden sm:block transition-colors duration-300 ${
                isScrolled ? "text-muted-foreground" : "text-primary-foreground/70"
              }`}
            >
              Gardens created, maintained & developed
            </span>
          </div>

          {/* Desktop Navigationsss */}
          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("services")}
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-foreground/80 hover:text-primary"
                  : "text-primary-foreground/90 hover:text-primary-foreground"
              }`}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("why-us")}
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-foreground/80 hover:text-primary"
                  : "text-primary-foreground/90 hover:text-primary-foreground"
              }`}
            >
              Why Us
            </button>
            <button
              onClick={() => scrollToSection("areas")}
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-foreground/80 hover:text-primary"
                  : "text-primary-foreground/90 hover:text-primary-foreground"
              }`}
            >
              Areas
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-foreground/80 hover:text-primary"
                  : "text-primary-foreground/90 hover:text-primary-foreground"
              }`}
            >
              Contact
            </button>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <a
              href="tel:07761303641"
              className={`hidden md:flex items-center gap-2 font-semibold transition-colors duration-300 ${
                isScrolled ? "text-primary" : "text-primary-foreground"
              }`}
            >
              <Phone className="h-4 w-4" />
              07761 303641
            </a>
            <Button
              variant="cta"
              size="sm"
              className="hidden sm:flex"
              onClick={() => scrollToSection("contact")}
            >
              Get Free Quote
            </Button>
            <a href="tel:07761303641">
              <Button variant="cta" size="icon" className="sm:hidden">
                <Phone className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
