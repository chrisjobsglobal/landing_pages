"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "TEST YOUR SKIN",
    description: "Use our at-home skin test to formulate your custom serum. Nothing to mail back!",
  },
  {
    number: "02",
    title: "PREVIEW YOUR FORMULA",
    description: "After completing your Skin Health Kit, you'll see your Skin Report and preview the ingredients in your formula.",
  },
  {
    number: "03",
    title: "APPLY SERUM",
    description: "Receive your custom serum in a few days. It's designed to work with your existing routine.",
  },
  {
    number: "04",
    title: "ADAPT AND PERFECT",
    description: "Each month, we'll adapt your formula so it continues to change as your skin changes.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-muteza-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 
            className="text-4xl lg:text-6xl font-bold text-muteza-dark"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            HOW THIS WORKS
          </h2>
          <p className="text-muteza-gray mt-4 text-lg">
            We take care of everything, you just have to test your skin and apply serum.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 mt-16 items-center">
          {/* Left - Steps */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="shrink-0">
                  <span 
                    className="text-5xl font-bold text-muteza-peach"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 
                    className="text-xl font-bold text-muteza-dark mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-muteza-gray leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full h-[500px] lg:h-[600px] rounded-3xl overflow-hidden">
              <Image
                src="/assets/images/how-it-works.jpg"
                alt="How it works"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
