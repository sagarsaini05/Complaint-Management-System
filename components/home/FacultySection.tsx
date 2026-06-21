"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Link as LinkIcon } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";

const FACULTY = [
  {
    name: "Dr. Sunita Kumari Chaurasia",
    role: "Head of Department — Computer Science",
    quote: "Empowering students through skill-based education and industry exposure.",
    email: "rajesh.kumar@dseu.ac.in",
  },
  {
    name: "Mr. Ravi Parkash Yadav",
    role: "Head of Department  — Computer Science",
    quote: "Building a supportive environment where every student's voice is heard.",
    email: "anjali.verma@dseu.ac.in",
  },
  {
    name: "Mr. Virendar Dagar",
    role: "Director",
    quote: "Connecting our skilled talent with the best opportunities in the industry.",
    email: "vikram.singh@dseu.ac.in",
  },
];

export const FacultySection = () => {
  return (
    <section className="py-24 bg-dseu-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold font-heading text-dseu-primary mb-4"
          >
            Meet Our Leaders
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Our dedicated faculty members are here to ensure your academic and professional growth.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FACULTY.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100 flex flex-col items-center text-center group"
            >
              <Avatar 
                name={member.name} 
                size="xl" 
                className="mb-6 ring-4 ring-dseu-light group-hover:ring-dseu-secondary transition-all" 
              />
              <h3 className="text-xl font-bold text-dseu-primary mb-1">{member.name}</h3>
              <p className="text-dseu-accent text-sm font-semibold mb-4">{member.role}</p>
              <p className="text-gray-500 italic mb-8 leading-relaxed">
                &quot;{member.quote}&quot;
              </p>
              
              <div className="mt-auto flex space-x-4">
                <a 
                  href="https://dseuadm.samarth.edu.in/index.php/site/contact"
                  className="p-3 bg-dseu-light rounded-full text-dseu-primary hover:bg-dseu-primary hover:text-white transition-all"
                >
                  <Mail size={25} />
                </a>
                {/* <a 
                  href="https://in.linkedin.com/in/sunita-chaurasia-72112990"
                  className="p-3 bg-dseu-light rounded-full text-dseu-primary hover:bg-dseu-primary hover:text-white transition-all"
                >
                  <LinkIcon size={20} />
                </a> */}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
