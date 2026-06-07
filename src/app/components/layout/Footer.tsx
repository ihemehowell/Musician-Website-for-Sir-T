import { Link } from "react-router";
import { Instagram, Facebook, Youtube, Twitter } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/music", label: "Music" },
    { to: "/videos", label: "Videos" },
    { to: "/events", label: "Events" },
    { to: "/press", label: "Press" },
    { to: "/contact", label: "Contact" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  ];

  return (
    <footer className="bg-brand-dark border-t border-brand-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <span className="text-2xl font-bold text-brand-cream font-[Georgia]">
                Sir T
              </span>
              <span className="w-2 h-2 rounded-full bg-brand-gold group-hover:scale-110 transition-transform" />
            </Link>
            <p className="text-brand-muted text-sm mb-6 max-w-xs">
              40+ Years of Music Ministry. Afrofusion · Gospel · Highlife ·
              Afro Ballad
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-cream hover:text-brand-gold transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-brand-cream font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-brand-muted hover:text-brand-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-brand-cream font-semibold mb-4">
              Stay Connected
            </h4>
            <p className="text-brand-muted text-sm mb-4">
              Subscribe to receive updates on new releases, events, and
              exclusive content.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2 flex-col sm:flex-row"
            >
              <Input
                type="email"
                placeholder="Your email"
                className="bg-brand-card border-brand-gold/30 text-brand-cream placeholder:text-brand-muted focus:border-brand-gold"
              />
              <Button
                type="submit"
                className="bg-brand-gold hover:bg-brand-gold-light text-brand-bg font-semibold whitespace-nowrap"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-gold/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-brand-muted text-sm">
            © {currentYear} Tosin Alao. Website by Bitvoratech.
          </p>
          <Link
            to="/privacy"
            className="text-brand-muted hover:text-brand-gold transition-colors text-sm"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
