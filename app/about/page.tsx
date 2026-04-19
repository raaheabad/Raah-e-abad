"use client";

import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="flex-1 mt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/compassion.png"
            alt="About Raah-e-Abad"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/50 via-brand-dark/70 to-brand-dark z-10" />
        </div>
        
        <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-brand-light mb-6"
          >
            About Raah-e-Abad
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-brand-light/80 max-w-2xl mx-auto font-light leading-relaxed"
          >
            A compassionate foundation built on respect, dignity, and a profound commitment to assisting families during their most challenging times.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-semibold text-brand-light mb-6">Our Mission</h2>
              <div className="space-y-6 text-brand-light/70 font-light leading-relaxed">
                <p>
                  Raah-e-Abad is an organization established solely for providing organized, respectful, and fully compliant funeral services. When families lose a loved one, they are often burdened by the intricate details and sudden logistics associated with funerals.
                </p>
                <p>
                  Our goal is to shoulder that burden—from initial body preparation and religious rituals to documentation, transportation, and final burial. We manage every step to allow families the space they need to mourn without stress.
                </p>
                <p>
                  We aim to be a beacon of empathy and reliability. Whatever the required service may be, we step in with a promise of dignity, utmost care, and swift action.
                </p>
              </div>

              <div className="mt-12 p-8 bg-brand-surface rounded-xl border border-brand-border lg:-mr-12 relative z-10">
                <h3 className="text-xl font-medium text-brand-gold mb-4">Financial Support & Quota System</h3>
                <p className="text-brand-light/70 font-light leading-relaxed mb-6">
                  We believe that every individual deserves a dignified farewell, regardless of their family's financial situation. That is why we operate a stringent yet accessible Quota System. Based on charitable donations and foundation support, we provide partial or full funeral packages to families unable to afford the expenses.
                </p>
                <WhatsAppButton text="Apply for Assistance" />
              </div>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="space-y-8"
            >
              <div className="relative h-[400px] rounded-2xl overflow-hidden border border-brand-border">
                <Image
                  src="/hero-bg.png"
                  alt="Compassionate Care"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="bg-gradient-to-r from-brand-surface to-brand-dark border border-brand-border p-8 rounded-2xl">
                <h3 className="text-xl font-medium text-brand-light mb-4 flex items-center">
                  <span className="w-8 h-px bg-brand-gold mr-4"></span>
                  Our Core Values
                </h3>
                <ul className="space-y-4">
                  <li className="flex flex-col">
                    <span className="text-brand-gold font-medium">Respect & Dignity</span>
                    <span className="text-brand-light/60 text-sm mt-1">Honoring the deceased through adherence to customs.</span>
                  </li>
                  <li className="flex flex-col">
                    <span className="text-brand-gold font-medium">Empathy</span>
                    <span className="text-brand-light/60 text-sm mt-1">Caring for grieving families with total compassion.</span>
                  </li>
                  <li className="flex flex-col">
                    <span className="text-brand-gold font-medium">Reliability</span>
                    <span className="text-brand-light/60 text-sm mt-1">Dependable, fast, and transparent services.</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
