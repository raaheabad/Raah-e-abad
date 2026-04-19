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
    bgImage: "/venue-bg.jpg", // Placeholder image path
    description: "Comprehensive venue management ensuring a comfortable space for family and guests.",
    features: [
      { name: "Food catering for guests (per person)", price: "Est. PKR 500 - 1,500" },
      { name: "Chairs, tables & tents setup", price: "Est. PKR 20,000 - 50,000" },
      { name: "Prayer/condolence gathering arrangements", price: "Est. PKR 10,000 - 30,000" },
      { name: "Complete event management", price: "Est. PKR 100,000+" },
    ]
  },
  {
    id: "coffin",
    icon: <LayoutTemplate className="w-8 h-8" />,
    title: "2. Coffin Services",
    bgImage: "/coffin-bg.jpg", // Placeholder image path
    description: "A selection of respectful caskets, providing affordable and premium choices.",
    features: [
      { name: "Standard Unpolished Wooden Coffin", price: "Est. PKR 15,000" },
      { name: "Polished Premium Wooden Casket", price: "Est. PKR 35,000+" },
      { name: "Steel/Metal Core Coffin (Transportation)", price: "Est. PKR 50,000+" },
      { name: "Imported Caskets", price: "Price on request" },
    ]
  },
  {
    id: "preparation",
    icon: <HeartPulse className="w-8 h-8" />,
    title: "3. Dead Body Preparation",
    bgImage: "/preparation-bg.jpg", // Placeholder image path
    description: "Religious and professional washing (Ghusl) and shrouding (Kafan).",
    features: [
      { name: "Ghusl (ritual washing) at home", price: "Est. PKR 5,000" },
      { name: "Ghusl at specialized facility", price: "Est. PKR 15,000" },
      { name: "Dressing/shrouding (Kafan material)", price: "Est. PKR 4,000 - 8,000" },
      { name: "Cold Storage (Per day)", price: "Est. PKR 5,000 - 10,000" },
    ]
  },
  {
    id: "certification",
    icon: <FileBadge className="w-8 h-8" />,
    title: "4. Death Certification",
    bgImage: "/certification-bg.jpg", // Placeholder image path
    description: "Guidance and direct assistance for processing essential legal paperwork easily.",
    features: [
      { name: "Basic Hospital Certificate Assistance", price: "Est. PKR 5,000" },
      { name: "Union Council Death Certificate Processing", price: "Est. PKR 10,000" },
      { name: "Fast-track/Urgent Legal Paperwork", price: "Est. PKR 20,000" },
      { name: "International Repatriation clearance", price: "Price on request" },
    ]
  },
  {
    id: "burial",
    icon: <Sprout className="w-8 h-8" />,
    title: "5. Burial Services",
    bgImage: "/burial-bg.jpg", // Placeholder image path
    description: "Complete physical grave preparation, allocation, and cemetery coordination.",
    features: [
      { name: "Grave Allocation & Purchasing", price: "Est. PKR 50,000 - 200,000" },
      { name: "Grave Digging & Preparation", price: "Est. PKR 15,000" },
      { name: "Masonry and Solidification (Pakki Qabr)", price: "Est. PKR 30,000+" },
      { name: "Tombstone & Engraving", price: "Est. PKR 15,000 - 50,000" },
    ]
  },
  {
    id: "transport",
    icon: <Truck className="w-8 h-8" />,
    title: "6. Transportation of Deceased",
    bgImage: "/transport-bg.jpg", // Placeholder image path
    description: "Respectful ambulance and hearse services for timely transfer of the deceased.",
    features: [
      { name: "Local Home to Mosque/Graveyard Transport", price: "Est. PKR 5,000 - 10,000" },
      { name: "Standard Ambulance Service", price: "Est. PKR 8,000" },
      { name: "VIP Hearse Service", price: "Est. PKR 25,000+" },
      { name: "Long-distance/City to City Transportation", price: "Est. PKR 50/km + base fee" },
    ]
  },
  {
    id: "support",
    icon: <HandCoins className="w-8 h-8" />,
    title: "7. Quota System / Financial Support",
    bgImage: "/support-bg.jpg", // Placeholder image path
    description: "For families unable to afford expenses. Driven strictly by donations and charity.",
    features: [
      { name: "Charity Basic Funeral Package", price: "Free of cost (Subject to approval)" },
      { name: "Partial Financial Subsidy", price: "Up to 50% waiver" },
      { name: "Zakat/Donation Funded Burial Processing", price: "Fully supported" },
    ]
  }
];

export default function ServicesPage() {
  return (
    <div className="flex-1 bg-brand-dark">
      {/* Header Section */}
      <div className="bg-brand-surface border-b border-brand-border pt-16 pb-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-semibold text-brand-light mb-6 tracking-tight"
          >
            Detailed Services & Pricing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-brand-light/70 max-w-3xl mx-auto text-lg leading-relaxed mb-8"
          >
            We offer end-to-end support to ensure the highest level of respect for the deceased. Each service below clearly outlines the estimated pricing to ensure financial transparency during your difficult time.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <WhatsAppButton text="Contact to Confirm Pricing" />
          </motion.div>
        </div>
      </div>

      {/* Services List */}
      <div className="flex flex-col">
        {detailedServices.map((service, idx) => (
          <section key={service.id} className="py-24 border-b border-brand-border/30 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className={`flex flex-col lg:flex-row gap-12 lg:gap-16 items-start ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Image Container Side */}
                <motion.div
                  initial={{ opacity: 0, x: idx % 2 === 1 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7 }}
                  className="w-full lg:w-[45%] shrink-0 sticky top-32"
                >
                  <div className="relative w-full aspect-[4/5] sm:aspect-[4/3] lg:aspect-[3/4] rounded-3xl overflow-hidden border border-brand-border shadow-2xl">
                    <Image
                      src={service.bgImage}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent pointer-events-none" />
                  </div>
                </motion.div>

                {/* Content Side: Info + Pricing */}
                <div className="w-full lg:w-[55%] flex flex-col pt-4">
                  {/* Left side: Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                  >
                    <div className="flex items-center mb-6">
                      <div className="w-16 h-16 bg-brand-surface rounded-xl flex items-center justify-center text-brand-gold border border-brand-gold/20 shadow-lg">
                        {service.icon}
                      </div>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-semibold text-brand-light mb-4">{service.title}</h2>
                    <p className="text-xl text-brand-light/70 font-light leading-relaxed mb-8 border-l-2 border-brand-gold pl-4">
                      {service.description}
                    </p>
                  </motion.div>

                  {/* Right side: Pricing Table */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="bg-brand-surface rounded-2xl border border-brand-border shadow-md overflow-hidden mb-8"
                  >
                    <div className="bg-brand-surface/80 px-6 py-5 border-b border-brand-border">
                      <h3 className="text-lg font-medium text-brand-light tracking-wide uppercase flex items-center">
                        Subcategories & Estimates
                      </h3>
                    </div>
                    <div className="divide-y divide-brand-border/50 bg-brand-dark/30">
                      {service.features.map((feature, fIdx) => (
                        <div key={fIdx} className="px-6 py-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 hover:bg-brand-surface/40 transition-colors">
                          <span className="text-brand-light/90 font-medium text-base">
                            {feature.name}
                          </span>
                          <span className="text-brand-gold font-mono text-sm tracking-wide bg-brand-dark px-3 py-1.5 rounded-md border border-brand-gold/20 shrink-0 shadow-sm">
                            {feature.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <WhatsAppButton text="Book this Service" className="w-full sm:w-auto px-8 py-4 text-lg" />
                  </motion.div>

                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
