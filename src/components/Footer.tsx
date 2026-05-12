import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 bg-card border-t border-border">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🍽️</span>
              <span className="font-display text-xl font-bold text-gradient">
                Foodies Fantasia
              </span>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm">
              Bringing the finest Indian cuisine to your doorstep. From
              traditional tiffins to royal biryanis — every bite tells a story.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { to: "/", label: "Home" },
                { to: "/menu", label: "Menu" },
                { to: "/orders", label: "Orders" },
                { to: "/cart", label: "Cart" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-3">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span>📧 hello@foodiesfantasia.com</span>
              <span>📞 +91 98765 43210</span>
              <span>📍 Bangalore, India</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © 2026 Foodies Fantasia. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
