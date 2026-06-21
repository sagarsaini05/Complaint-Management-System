"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, MessageCircle, Globe, Link as LinkIcon, Camera } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dseu-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="text-dseu-secondary" size={40} />
              <span className="text-3xl font-bold font-heading tracking-tight">DSEU Rajokari</span>
            </Link>
            <p className="text-gray-300 leading-relaxed">
              DSEU Rajokari Campus is committed to providing skill-based education 
              to empower the youth of India for a better tomorrow.
            </p>
            <div className="flex space-x-4">
              <a href="https://dseu.ac.in/amenities/Scholarship" className="hover:text-dseu-secondary transition-colors"><MessageCircle size={20} /></a>
              <a href="https://www.dseu.ac.in/Admission" className="hover:text-dseu-secondary transition-colors"><Globe size={20} /></a>
              <a href="https://www.linkedin.com/school/delhi-skill-and-entrepreneurship-university/?originalSubdomain=in" className="hover:text-dseu-secondary transition-colors"><LinkIcon size={20} /></a>
              <a href="#" className="hover:text-dseu-secondary transition-colors"><Camera size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold font-heading mb-6 text-dseu-secondary">Quick Links</h3>
            <ul className="space-y-4">
              {[
                { name: "About Rajokari Campus", href: "/about" },
                { name: "Academic Programs", href: "/academic" },
                { name: "Campus Map", href: "/map" },
                { name: "Contact Us", href: "/contact" },
                { name: "Grievance Portal", href: "/login" }
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-white transition-colors flex items-center group">
                    <span className="h-px w-0 bg-dseu-secondary mr-0 group-hover:w-3 group-hover:mr-2 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-xl font-bold font-heading mb-6 text-dseu-secondary">Rajokari Campus</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-dseu-secondary shrink-0 mt-1" />
                <span><a href="https://share.google/nweA9ie8mDQZIj3Yy">Rajokari, New Delhi - 110038</a></span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-dseu-secondary shrink-0 mt-1" />
                <span>Administrative Block</span>
              </li>
            </ul>
          </div>
          

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold font-heading mb-6 text-dseu-secondary">Contact Us</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-dseu-secondary" />
                <a href="mailto:rajokari.helpdesk@dseu.ac.in" className="hover:text-white transition-colors">rajokari.helpdesk@dseu.ac.in</a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-dseu-secondary" />
                <a href="tel:+911126315050" className="hover:text-white transition-colors">011 2412 4837</a>
              </li>
              <li className="pt-4">
                <p className="text-sm font-medium text-white mb-2">Technical Support:</p>
                <p className="text-xs text-gray-400">Available Mon-Fri, 9:00 AM - 5:00 PM</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {currentYear} DSEU Rajokari Campus. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {/* <a href="#"  className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a> */} 
          </div>
        </div>
      </div>
    </footer>
  );
};
