"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const navLinks = [
  { href: "#product", label: "PRODUCT" },
  { href: "#how-it-works", label: "HOW IT WORKS" },
  { href: "#reviews", label: "REVIEWS" },
  { href: "#", label: "SIGN UP/IN" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? "bg-white/80 backdrop-blur-xl shadow-lg border-white/20" 
          : "bg-white/10 backdrop-blur-sm border-white/30"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold tracking-wider text-muteza-dark" style={{ fontFamily: "'Playfair Display', serif" }}>
            MUTEZA
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-muteza-gray hover:text-muteza-dark transition-colors tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <Button
            className="bg-muteza-dark hover:bg-muteza-dark/90 text-white px-6 py-2 rounded-full text-sm font-medium tracking-wide"
          >
            GET STARTED
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}
