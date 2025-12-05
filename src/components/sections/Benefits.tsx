"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Leaf, Droplet } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "ADAPTS TO YOUR NEEDS",
    description: "As you do your skin test with our Skin Health Kit each month, your formulation will continue to adapt to the changing needs of your skin.",
  },
  {
    icon: Leaf,
    title: "BEST INGREDIENTS",
    description: "Developed with natural ingredients, the only scents you'll find in our products come from nature.",
  },
  {
    icon: Droplet,
    title: "YOUR PERFECT DOSE",
    description: "Each formula contains ingredients in the dosages that will do the most for your skin at that time.",
  },
];

export function Benefits() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center p-8"
            >
              {/* Icon */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muteza-cream flex items-center justify-center">
                <benefit.icon className="w-10 h-10 text-muteza-peach" />
              </div>
              
              {/* Title */}
              <h3 
                className="text-xl font-bold text-muteza-dark mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {benefit.title}
              </h3>
              
              {/* Description */}
              <p className="text-muteza-gray leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
