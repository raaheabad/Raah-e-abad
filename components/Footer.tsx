import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-surface border-t border-brand-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-xl font-semibold tracking-wider text-brand-gold">
              RAAH-E-ABAD
            </Link>
            <p className="mt-4 text-sm text-brand-light/70 leading-relaxed">
              A compassionate service platform designed to assist families during difficult times by providing organized, respectful funeral-related services.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-brand-light tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-brand-light/70 hover:text-brand-gold transition-colors">Home</Link></li>
              <li><Link href="/services" className="text-sm text-brand-light/70 hover:text-brand-gold transition-colors">Services</Link></li>
              <li><Link href="/about" className="text-sm text-brand-light/70 hover:text-brand-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-brand-light/70 hover:text-brand-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-brand-light tracking-wider uppercase mb-4">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-sm text-brand-light/70">Venue Arrangements</li>
              <li className="text-sm text-brand-light/70">Coffin Services</li>
              <li className="text-sm text-brand-light/70">Dead Body Preparation</li>
              <li className="text-sm text-brand-light/70">Burial Services</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-brand-light tracking-wider uppercase mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-brand-gold mr-3 mt-0.5" />
                <span className="text-sm text-brand-light/70">+92 348 4656359</span>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 text-brand-gold mr-3 mt-0.5" />
                <span className="text-sm text-brand-light/70">raaheabad@gmail.com</span>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-brand-gold mr-3 mt-0.5" />
                <span className="text-sm text-brand-light/70">Serving across Pakistan with dedication.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-brand-border text-center">
          <p className="text-sm text-brand-light/50">
            &copy; {new Date().getFullYear()} Raah-e-Abad. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
