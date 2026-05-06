"use client";

import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Users, LayoutTemplate, HeartPulse, FileBadge, Sprout, Truck, HandCoins } from "lucide-react";
import { motion } from "framer-motion";

const detailedServices: any[] = [
  {
    id: "preparation",
    icon: <HeartPulse className="w-8 h-8" />,
    title: "1. Body Preparation",
    bgImage: "/preparation-bg.jpg", // Placeholder image path
    description: "Religious and professional washing (Ghusl) and shrouding (Kafan).",
    price: "PKR 6,000 – 18,000",
    subcategories: [
      "Ghusl (ritual washing) at home",
      "Ghusl at specialized facility",
      "Dressing/shrouding (Kafan material)",
      "Cold Storage (Per day)"
    ],
    features: [
      { type: "header", name: "Male Deceased" },
      { name: "Urban Areas", price: "PKR 10,000 – 15,000" },
      { name: "Semi-Urban", price: "PKR 8,000 – 12,000" },
      { name: "Rural Areas", price: "PKR 6,000 – 10,000" },
      { isNote: true, name: "👉 Slightly lower cost due to simpler preparation" },
      { type: "header", name: "Female Deceased" },
      { name: "Urban Areas", price: "PKR 12,000 – 18,000" },
      { name: "Semi-Urban", price: "PKR 10,000 – 15,000" },
      { name: "Rural Areas", price: "PKR 8,000 – 12,000" },
      { isNote: true, name: "👉 Slightly higher cost due to: More careful handling, female staff requirement, and additional preparation steps" }
    ]
  },
  {
    id: "coffin",
    icon: <LayoutTemplate className="w-8 h-8" />,
    title: "2. Coffin",
    bgImage: "/coffin2.jpg", // Placeholder image path
    description: "A selection of respectful caskets, providing affordable and premium choices.",
    price: "PKR 5,000 – 20,000",
    subcategories: [
      "Standard Unpolished Wooden Coffin",
      "Polished Premium Wooden Casket",
      "Steel/Metal Core Coffin (Transportation)",
      "Imported Caskets"
    ]
  },
  {
    id: "burial",
    icon: <Sprout className="w-8 h-8" />,
    title: "3. Burial (Grave + Digging)",
    bgImage: "/burial2.jpg", // Placeholder image path
    description: "Complete physical grave preparation, allocation, and cemetery coordination.",
    price: "PKR 8,000 – 30,000+",
    subcategories: [
      "Grave Allocation & Purchasing",
      "Grave Digging & Preparation",
      "Masonry and Solidification (Pakki Qabr)",
      "Tombstone & Engraving"
    ],
    features: [
      { type: "header", name: "Urban Areas (City – e.g., DHA, Gulberg, Johar Town)" },
      { name: "Standard Burial", price: "PKR 15,000 – 20,000" },
      { name: "Premium Burial (better grave prep, faster service)", price: "PKR 20,000 – 30,000" },
      { isNote: true, name: "👉 Reason: Higher labor cost, expectations, and graveyard charges" },
      { type: "header", name: "Semi-Urban Areas" },
      { name: "Burial Cost", price: "PKR 12,000 – 18,000" },
      { type: "header", name: "Rural / Village Areas (e.g., Raiwind outskirts, villages)" },
      { name: "Burial Cost", price: "PKR 8,000 – 12,000" },
      { isNote: true, name: "👉 Lower cost due to community support, but fewer facilities" },
      { type: "header", name: "Additional Note (Optional add-on)" },
      { name: "Grave reservation / urgent arrangement", price: "+ PKR 3,000 – 5,000" }
    ]
  },
  {
    id: "transport",
    icon: <Truck className="w-8 h-8" />,
    title: "4. Transportation",
    bgImage: "/transport-bg.jpg", // Placeholder image path
    description: "Respectful ambulance and hearse services for timely transfer of the deceased.",
    price: "PKR 2,000 – 8,000",
    subcategories: [
      "Local Home to Mosque/Graveyard Transport",
      "Standard Ambulance Service",
      "VIP Hearse Service",
      "Long-distance/City to City Transportation"
    ]
  },
  {
    id: "venue",
    icon: <Users className="w-8 h-8" />,
    title: "5. Catering",
    bgImage: "/catering2.jpg", // Placeholder image path
    description: "Comprehensive catering management ensuring comfortable food arrangements for family and guests.",
    price: "PKR 10,000 – 50,000+",
    subcategories: [
      "Food catering for guests (per person)",
      "Chairs, tables & tents setup",
      "Prayer/condolence gathering arrangements",
      "Complete event management"
    ]
  },
  {
    id: "support",
    icon: <HandCoins className="w-8 h-8" />,
    title: "6. Quota System / Financial Support",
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
                        {service.features ? "Detailed Pricing & Estimates" : "Included Services & Estimate"}
                      </h3>
                    </div>
                    <div className="divide-y divide-brand-border/50 bg-brand-dark/30">
                      {service.subcategories && (
                        <>
                          {service.subcategories.map((sub: string, sIdx: number) => (
                            <div key={`sub-${sIdx}`} className="px-6 py-4 hover:bg-brand-surface/40 transition-colors flex items-center gap-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-brand-gold/50" />
                              <span className="text-brand-light/80 text-base">
                                {sub}
                              </span>
                            </div>
                          ))}
                        </>
                      )}
                      
                      {service.features && (
                        service.features.map((feature: any, fIdx: number) => {
                          if (feature.type === 'header') {
                            return (
                              <div key={`feat-${fIdx}`} className="px-6 py-3 bg-brand-surface/40 border-y border-brand-border/50 mt-2">
                                <span className="text-brand-light font-semibold text-sm tracking-wider uppercase text-brand-gold/90">
                                  {feature.name}
                                </span>
                              </div>
                            );
                          }
                          if (feature.isNote) {
                            return (
                              <div key={`feat-${fIdx}`} className="px-6 py-3 bg-brand-dark/40 border-l-2 border-brand-gold/50">
                                <span className="text-brand-light/70 text-sm italic">
                                  {feature.name}
                                </span>
                              </div>
                            );
                          }
                          return (
                            <div key={`feat-${fIdx}`} className="px-6 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 hover:bg-brand-surface/40 transition-colors">
                              <span className="text-brand-light/90 font-medium text-base">
                                {feature.name}
                              </span>
                              {feature.price && (
                                <span className="text-brand-gold font-mono text-sm tracking-wide bg-brand-dark px-3 py-1.5 rounded-md border border-brand-gold/20 shrink-0 shadow-sm">
                                  {feature.price}
                                </span>
                              )}
                            </div>
                          );
                        })
                      )}

                      {service.price && (
                        <div className="px-6 py-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-brand-surface/20 border-t border-brand-border">
                          <span className="text-brand-light font-medium text-base">
                            Overall Price Range
                          </span>
                          <span className="text-brand-gold font-mono text-base tracking-wide bg-brand-dark px-4 py-2 rounded-md border border-brand-gold/20 shrink-0 shadow-sm">
                            {service.price}
                          </span>
                        </div>
                      )}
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
