"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Twitter } from "lucide-react";

const footerLinks = {
  main: [
    { href: "#product", label: "PRODUCT" },
    { href: "#how-it-works", label: "HOW IT WORKS" },
    { href: "#", label: "FAQ" },
    { href: "#reviews", label: "REVIEWS" },
    { href: "#", label: "BLOG" },
  ],
  social: [
    { href: "https://instagram.com", label: "INSTAGRAM", icon: Instagram },
    { href: "https://twitter.com", label: "TWITTER", icon: Twitter },
    { href: "https://dribbble.com", label: "DRIBBBLE", icon: null },
  ],
};

export function Footer() {
  return (
    <footer className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 
              className="text-2xl font-bold text-muteza-dark mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              MUTEZA
            </h3>
          </motion.div>

          {/* Main Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ul className="space-y-3">
              {footerLinks.main.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muteza-gray hover:text-muteza-dark transition-colors tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ul className="space-y-3">
              {footerLinks.social.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muteza-gray hover:text-muteza-dark transition-colors tracking-wide"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-sm text-muteza-gray"
          >
            <p className="mb-2">© 2024 Muteza</p>
            <p className="mb-4">
              Recreated with ❤️ as a landing page demo
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-muteza-dark transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-muteza-dark transition-colors">
                Terms
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
