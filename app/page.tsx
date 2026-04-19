"use client";

import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import { HeartHandshake, FileText, ArrowRight, HomeIcon, Truck, Users } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Users className="w-6 h-6" />,
    title: "Venue & Arrangements",
    desc: "Complete event management for funeral gatherings including food, seating, and tents.",
  },
  {
    icon: <HomeIcon className="w-6 h-6" />,
    title: "Coffin Services",
    desc: "A wide range of respectful caskets, from affordable to premium options.",
  },
  {
    icon: <HeartHandshake className="w-6 h-6" />,
    title: "Dead Body Preparation",
    desc: "Ghusl and Kafan managed professionally according to religious requirements.",
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Paperwork & Certification",
    desc: "Assistance with death certificate processing and legal document guidance.",
  },
  {
    icon: <Truck className="w-6 h-6" />,
    title: "Transportation",
    desc: "Ambulance and hearse services for dignified transfer, both local and long-distance.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.png"
            alt="Serene Environment"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/40 via-brand-dark/60 to-brand-dark z-10" />
        </div>
        
        <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-semibold tracking-tight text-brand-light mb-6"
          >
            Compassion During Difficult Times
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-brand-light/80 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Raah-e-Abad is dedicated to assisting families with organized, respectful funeral services, allowing you to focus on honoring your loved ones.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <WhatsAppButton text="Request Assistance" />
            <Link 
              href="/services" 
              className="inline-flex items-center px-6 py-3 border border-brand-border text-base font-medium rounded-md text-brand-light hover:bg-brand-surface transition-colors"
            >
              Our Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-brand-surface relative overflow-hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-brand-light">Comprehensive Support</h2>
            <p className="mt-4 text-brand-light/60 max-w-2xl mx-auto">
              We handle the logistics so you have the space to grieve. Our services cover every required aspect, strictly adhering to religious and legal customs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {services.map((svc, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-brand-dark border border-brand-border p-8 rounded-xl hover:border-brand-gold/30 transition-colors group"
              >
                <div className="w-12 h-12 bg-brand-surface rounded-lg flex items-center justify-center text-brand-gold mb-6 group-hover:scale-110 transition-transform">
                  {svc.icon}
                </div>
                <h3 className="text-xl font-medium text-brand-light mb-3">{svc.title}</h3>
                <p className="text-brand-light/60 leading-relaxed">{svc.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
             <Link href="/services" className="inline-flex items-center text-brand-gold hover:text-[#d8bf94] font-medium transition-colors">
               View Full Details <ArrowRight className="ml-2 w-4 h-4" />
             </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-semibold text-brand-light mb-6">A Mission of Empathy</h2>
              <p className="text-brand-light/70 leading-relaxed mb-6 font-light">
                Raah-e-Abad was founded with a singular purpose: to relieve the burden from grieving families. We understand that during times of immense loss, logistical details like transport, documentation, and venue arrangement can be overwhelming.
              </p>
              <p className="text-brand-light/70 leading-relaxed mb-8 font-light">
                Our trusted team guides you through every step, providing professional and respectful end-to-end management, ensuring the dignity of the deceased is preserved at all phases.
              </p>
              <WhatsAppButton text="Contact Us on WhatsApp" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] rounded-2xl overflow-hidden border border-brand-border"
            >
               <Image
                src="/compassion.png"
                alt="Compassion and Support"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
