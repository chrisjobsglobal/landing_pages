"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of the hero section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  // Image moves slower (parallax factor 0.5 = half speed)
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={containerRef} className="min-h-screen pt-20 relative overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center min-h-[calc(100vh-5rem)]">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 px-6 lg:px-12 xl:px-24 py-16 lg:py-0 lg:w-1/2"
        >
          {/* Main Headline */}
          <h1 
            className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-muteza-dark"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="text-muteza-peach">YOUR</span>
            <br />
            <span className="text-muteza-peach">PERSONALISED</span>
            <br />
            <span className="text-muteza-dark">MIRACLE</span>
            <br />
            <span className="text-muteza-dark">SERUM TO</span>
            <br />
            <span className="text-muteza-dark">PERFECT SKIN</span>
          </h1>

          {/* CTA Button - Bottom right of text */}
          <div className="flex justify-end mt-10">
            <motion.a
              href="#product"
              className="inline-flex items-center gap-4 group"
              whileHover={{ x: 10 }}
            >
              <span className="text-lg font-medium tracking-wide text-muteza-dark">
                GET<br />YOURS NOW
              </span>
              <span className="w-24 h-24 rounded-full bg-muteza-dark flex items-center justify-center group-hover:bg-muteza-peach transition-colors">
                <ArrowRight className="w-10 h-10 text-white" />
              </span>
            </motion.a>
          </div>
        </motion.div>

        {/* Right Image - Full width, sticks to right, horizontal orientation with top margin */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative lg:w-1/2 h-[400px] lg:h-[70vh] w-full lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2"
        >
          {/* Container/Window - no radius */}
          <div className="relative w-full h-full overflow-hidden">
            {/* Image - moves slower (parallax) */}
            <motion.div
              style={{ y: imageY }}
              className="absolute inset-0 w-full h-[130%] -top-[15%]"
            >
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: "url('/assets/images/hero-banner.jpg')",
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
