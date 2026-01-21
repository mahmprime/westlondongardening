import { Phone, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-narrow mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-display text-xl font-bold mb-4">
              West London Gardeners
            </h3>
            <p className="text-primary-foreground/70 text-sm mb-4">
              Family-run gardening and landscaping business serving West London
              since 1999. Creating, maintaining & developing beautiful outdoor
              spaces.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>Garden Maintenance</li>
              <li>Garden Makeovers</li>
              <li>Full Landscaping</li>
              <li>Patios & Decking</li>
              <li>Garden Clearances</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="tel:07761303641"
                className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                <Phone className="h-4 w-4" />
                07761 303641
              </a>
              <a
                href="mailto:kieranleonardcontact@gmail.com"
                className="flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
              >
                <Mail className="h-4 w-4" />
                kieranleonardcontact@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            © {currentYear} West London Gardeners. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
