import { Link } from "wouter";
import { Coffee, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 group mb-6 inline-flex">
              <div className="bg-accent/20 text-accent p-2 rounded-xl">
                <Coffee className="w-6 h-6" />
              </div>
              <span className="font-display font-bold text-2xl text-white">
                Chai Sutta Bar
              </span>
            </Link>
            <p className="text-primary-foreground/70 mb-6 font-medium italic">
              "Cuddle the Kulhad"
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-primary-foreground/10 rounded-full hover:bg-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-primary-foreground/10 rounded-full hover:bg-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl font-semibold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-primary-foreground/70 hover:text-accent transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/menu" className="text-primary-foreground/70 hover:text-accent transition-colors">Our Menu</Link>
              </li>
              <li>
                <Link href="/cart" className="text-primary-foreground/70 hover:text-accent transition-colors">Order Online</Link>
              </li>
              <li>
                <Link href="/admin" className="text-primary-foreground/70 hover:text-accent transition-colors">Admin Portal</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-xl font-semibold mb-6 text-white">Visit Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-primary-foreground/70">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-1" />
                <span>Chai Sutta Bar Araria,<br />Main Road, Araria, Bihar 854311</span>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/70">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>hello@chaisuttabar-araria.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p>© {new Date().getFullYear()} Chai Sutta Bar Araria. All rights reserved.</p>
          <p>Crafted with love and lots of Chai ☕</p>
        </div>
      </div>
    </footer>
  );
}
