"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const badges = [
  { icon: "🚫💐", label: "NO ADDED FRAGRANCE" },
  { icon: "🧴✓", label: "SULPHATE FREE" },
  { icon: "🌾✗", label: "GLUTEN-FREE" },
  { icon: "🐰💚", label: "CRUELTY-FREE" },
];

export function Ingredients() {
  return (
    <section className="py-24 bg-muteza-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 
            className="text-3xl lg:text-5xl font-bold text-muteza-dark max-w-4xl mx-auto leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            GET THE RIGHT INGREDIENTS AT THE RIGHT AMOUNTS FOR YOUR SKIN.
          </h2>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Badges and Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Badges Grid */}
            <div className="grid grid-cols-2 gap-4">
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="text-3xl mb-2">{badge.icon}</div>
                  <p className="text-sm font-semibold text-muteza-dark tracking-wide">
                    {badge.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Image */}
            <div className="relative h-64 rounded-2xl overflow-hidden">
              <Image
                src="/assets/images/ingredients-info.jpg"
                alt="Tailored just for you"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Right - Large Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[500px] rounded-3xl overflow-hidden"
          >
            <Image
              src="/assets/images/ingredients-benefits.jpg"
              alt="Natural ingredients"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
