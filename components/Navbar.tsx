import Link from "next/link";
import { Phone } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 glass-panel border-b-0 border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-xl font-semibold tracking-wider text-brand-gold">
              RAAH-E-ABAD
            </Link>
          </div>
          
          <div className="hidden md:flex flex-1 justify-center space-x-8">
            <Link href="/" className="text-sm font-medium text-brand-light hover:text-brand-gold transition-colors">
              Home
            </Link>
            <Link href="/services" className="text-sm font-medium text-brand-light hover:text-brand-gold transition-colors">
              Services
            </Link>
            <Link href="/about" className="text-sm font-medium text-brand-light hover:text-brand-gold transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-sm font-medium text-brand-light hover:text-brand-gold transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex items-center">
            <a 
              href="https://wa.me/923484656359" 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 border border-brand-gold text-sm font-medium rounded-md text-brand-dark bg-brand-gold hover:bg-[#d8bf94] transition-colors"
            >
              <Phone className="w-4 h-4 mr-2" />
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
