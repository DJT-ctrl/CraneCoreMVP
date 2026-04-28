import { Link } from "react-router-dom";
import { Globe, Linkedin, Twitter } from "lucide-react";
import { Building2 } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card/50 border-t border-primary/30 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-24 mb-20">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Crane Core Group</h3>
            <p className="text-sm leading-relaxed text-foreground/70 max-w-xs">
              High-precision editorial interface for the next generation of architectural builders and structural designers.
            </p>
          </div>

          {/* Product Column */}
          <div className="space-y-6">
            <h4 className="font-mono text-xs tracking-widest font-bold text-primary uppercase">Product</h4>
            <ul className="space-y-3">
              <li>
                <Link to="#" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200">
                  Insights Engine
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200">
                  Blueprint Analysis
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200">
                  QTO Generator
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200">
                  Cost Tracker
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="space-y-6">
            <h4 className="font-mono text-xs tracking-widest font-bold text-primary uppercase">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link to="#" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200">
                  Contractors
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200">
                  Architects
                </Link>
              </li>
              <li>
                <Link to="/app/settings" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200">
                  Case Studies
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="space-y-6">
            <h4 className="font-mono text-xs tracking-widest font-bold text-primary uppercase">Legal</h4>
            <ul className="space-y-3">
              <li>
                <Link to="#" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200">
                  Blueprint Privacy
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="#" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200">
                  Security Compliance
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-foreground/70">
            © {currentYear} Crane Core Group. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <Link to="#" className="text-foreground/80 hover:text-primary transition-colors duration-200" aria-label="Website">
              <Globe className="w-4 h-4" />
            </Link>
            <Link to="#" className="text-foreground/80 hover:text-primary transition-colors duration-200" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </Link>
            <Link to="#" className="text-foreground/80 hover:text-primary transition-colors duration-200" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
