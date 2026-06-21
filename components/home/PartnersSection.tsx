"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, Globe, Cpu, Cloud, ShieldCheck } from "lucide-react";

const PARTNERS = [
  { name: "Thoughtwork", icon: Building2 },
  { name: "Nokia", icon: Globe },
  { name: "Wipro", icon: Cpu },
  { name: "Unthinkable", icon: Cloud },
  { name: "Kendryl", icon: ShieldCheck },
];

export const PartnersSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold font-heading text-dseu-primary mb-4"
          >
            Our Industry Partners
          </motion.h2>
          <div className="w-24 h-1 bg-dseu-secondary mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {PARTNERS.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex flex-col items-center justify-center p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all w-40 h-40 group"
            >
              <partner.icon 
                size={48} 
                className="text-gray-400 group-hover:text-dseu-primary transition-colors mb-4" 
              />
              <span className="font-bold text-gray-500 group-hover:text-dseu-primary transition-colors">
                {partner.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
