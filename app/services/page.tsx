"use client";

import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Users, LayoutTemplate, HeartPulse, FileBadge, Sprout, Truck, HandCoins } from "lucide-react";
import { motion } from "framer-motion";

const detailedServices = [
  {
    id: "venue",
    icon: <Users className="w-8 h-8" />,
    title: "1. Venue Arrangements",
    features: [
      "Food catering for guests",
      "Chairs, tables, tents, and gathering setup",
      "Prayer/condolence gathering arrangements",
      "Complete event management for funeral gatherings",
    ]
  },
  {
    id: "coffin",
    icon: <LayoutTemplate className="w-8 h-8" />,
    title: "2. Coffin Services",
    features: [
      "Different types of coffins/caskets",
      "Affordable and premium options available",
    ]
  },
  {
    id: "preparation",
    icon: <HeartPulse className="w-8 h-8" />,
    title: "3. Dead Body Preparation",
    features: [
      "Ghusl (ritual washing) handled by experts",
      "Dressing/shrouding (Kafan)",
      "Body preparation according to strict religious requirements",
      "Respectful and professional handling",
    ]
  },
  {
    id: "certification",
    icon: <FileBadge className="w-8 h-8" />,
    title: "4. Death Certification",
    features: [
      "Assistance with death certificate processing",
      "Required document guidance",
      "Legal paperwork support",
      "Fast-track service (if available)",
    ]
  },
  {
    id: "burial",
    icon: <Sprout className="w-8 h-8" />,
    title: "5. Burial Services",
    features: [
      "Grave digging arrangements",
      "Grave allocation and booking",
      "Cemetery coordination",
      "Burial management and strict supervision",
    ]
  },
  {
    id: "transport",
    icon: <Truck className="w-8 h-8" />,
    title: "6. Transportation of Deceased",
    features: [
      "Transport from home to mosque/graveyard",
      "Ambulance and hearse service provision",
      "Long-distance transportation (if required)",
      "Timely and respectful transfer",
    ]
  },
  {
    id: "support",
    icon: <HandCoins className="w-8 h-8" />,
    title: "7. Quota System / Financial Support",
    features: [
      "Support for families unable to afford expenses",
      "Donation-based assistance programs",
      "Complete charity funeral packages",
    ]
  }
];

export default function ServicesPage() {
  return (
    <div className="flex-1 mt-20">
      <div className="bg-brand-surface border-b border-brand-border pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-semibold text-brand-light mb-6 tracking-tight"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-brand-light/70 max-w-3xl mx-auto text-lg leading-relaxed"
          >
            We offer end-to-end support to ensure the highest level of respect for the deceased, while providing invaluable relief and peace of mind to the family. All requests are managed via WhatsApp to ensure a fast, personal response.
          </motion.p>
        </div>
      </div>

      <div className="py-24 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {detailedServices.map((service, idx) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-brand-surface/50 border border-brand-border rounded-2xl p-8 hover:border-brand-gold/40 transition-all group"
              >
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-brand-dark rounded-xl flex items-center justify-center text-brand-gold border border-brand-border group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h2 className="text-2xl font-medium text-brand-light ml-5">{service.title}</h2>
                </div>
                
                <ul className="space-y-4">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start text-brand-light/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-2.5 mr-3 flex-shrink-0" />
                      <span className="font-light leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
            
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="relative rounded-2xl overflow-hidden border border-brand-border min-h-[300px]"
            >
              <Image
                src="/coffin.png"
                alt="Premium Coffin services"
                fill
                className="object-cover transition-transform hover:scale-105 duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <WhatsAppButton text="Inquire About Specific Services" className="w-full" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
