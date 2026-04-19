"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed w-full z-50 glass-panel border-b-0 border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" onClick={closeMenu} className="text-xl font-semibold tracking-wider text-brand-gold">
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

          <div className="hidden md:flex items-center">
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

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button 
              onClick={toggleMenu}
              className="text-brand-light hover:text-brand-gold focus:outline-none transition-colors"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-20 left-0 w-full bg-brand-surface/95 backdrop-blur-lg border-b border-brand-border shadow-2xl overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 space-y-2 flex flex-col items-center text-center">
              <Link 
                href="/" 
                onClick={closeMenu}
                className="w-full max-w-sm block px-3 py-4 text-lg font-medium text-brand-light hover:text-brand-gold hover:bg-brand-dark/50 rounded-md transition-colors"
              >
                Home
              </Link>
              <Link 
                href="/services" 
                onClick={closeMenu}
                className="w-full max-w-sm block px-3 py-4 text-lg font-medium text-brand-light hover:text-brand-gold hover:bg-brand-dark/50 rounded-md transition-colors"
              >
                Services
              </Link>
              <Link 
                href="/about" 
                onClick={closeMenu}
                className="w-full max-w-sm block px-3 py-4 text-lg font-medium text-brand-light hover:text-brand-gold hover:bg-brand-dark/50 rounded-md transition-colors"
              >
                About
              </Link>
              <Link 
                href="/contact" 
                onClick={closeMenu}
                className="w-full max-w-sm block px-3 py-4 text-lg font-medium text-brand-light hover:text-brand-gold hover:bg-brand-dark/50 rounded-md transition-colors"
              >
                Contact
              </Link>
              
              <div className="w-full max-w-sm pt-6 mt-4 border-t border-brand-border px-3">
                <a 
                  href="https://wa.me/923484656359" 
                  target="_blank"
                  rel="noreferrer"
                  onClick={closeMenu}
                  className="w-full inline-flex items-center justify-center px-4 py-4 border border-brand-gold shadow-[0_0_15px_rgba(198,168,124,0.3)] text-base font-medium rounded-md text-brand-dark bg-brand-gold hover:bg-[#d8bf94] transition-colors"
                >
                  <Phone className="w-5 h-5 mr-3" />
                  WhatsApp Support
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
