"use client";

import WhatsAppButton from "@/components/WhatsAppButton";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="flex-1 mt-20 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-semibold text-brand-light mb-4"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-brand-light/70 max-w-2xl mx-auto text-lg"
          >
            We are available to assist you. The fastest way to reach our support team is via WhatsApp.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-brand-surface border border-brand-border rounded-2xl p-8 flex flex-col items-center text-center hover:border-brand-gold/30 transition-colors"
          >
            <div className="w-16 h-16 bg-[#25D366]/10 rounded-full flex items-center justify-center mb-6">
              <Phone className="w-8 h-8 text-[#25D366]" />
            </div>
            <h2 className="text-2xl font-medium text-brand-light mb-4">Urgent Assistance</h2>
            <p className="text-brand-light/70 mb-8 max-w-sm">
              For immediate support, grave allocation, transport, or service booking, reach us instantly through WhatsApp.
            </p>
            <WhatsAppButton text="Chat on WhatsApp" />
            <p className="mt-6 text-sm text-brand-light/50 font-mono">+92 348 4656359</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-brand-surface/50 border border-brand-border rounded-2xl p-8 space-y-8"
          >
            <h2 className="text-2xl font-medium text-brand-light mb-6">Other Ways to Reach Us</h2>

            <div className="flex items-start">
              <Mail className="w-6 h-6 text-brand-gold mr-4 mt-1" />
              <div>
                <h3 className="text-lg font-medium text-brand-light">Email Support</h3>
                <p className="text-brand-light/60 mt-1">raaheabad@gmail.com</p>
                <p className="text-brand-light/50 text-sm mt-1">For general inquiries and donations.</p>
              </div>
            </div>

            <div className="w-full h-px bg-brand-border" />

            <div className="flex items-start">
              <MapPin className="w-6 h-6 text-brand-gold mr-4 mt-1" />
              <div>
                <h3 className="text-lg font-medium text-brand-light">Headquarters</h3>
                <p className="text-brand-light/60 mt-1">Lahore, Pakistan</p>
                <p className="text-brand-light/50 text-sm mt-1">Serving all regions via our extended network.</p>
              </div>
            </div>

            <div className="w-full h-px bg-brand-border" />

            <div className="flex items-start">
              <Clock className="w-6 h-6 text-brand-gold mr-4 mt-1" />
              <div>
                <h3 className="text-lg font-medium text-brand-light">Service Hours</h3>
                <p className="text-brand-light/60 mt-1">24/7 Support Available</p>
                <p className="text-brand-light/50 text-sm mt-1">Because emergencies don't wait.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
