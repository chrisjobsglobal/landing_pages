"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ScienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  // Text parallax
  const textY = useTransform(scrollYProgress, [0, 1], ["200px", "-300px"]);
  
  // Serum moves very slowly (almost fixed)
  const serumY = useTransform(scrollYProgress, [0, 1], ["30px", "-30px"]);
  
  // Flopet and Peelpet move much faster (creates depth effect)
  const decorY = useTransform(scrollYProgress, [0, 1], ["200px", "-300px"]);

  return (
    <section ref={sectionRef} id="product" className="min-h-[120vh] bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative h-full py-32">
        
        {/* Main Layout - Text on sides, Serum in middle */}
        <div className="relative flex items-center justify-between min-h-[600px]">
          
          {/* Left Side - Title */}
          <motion.div
            style={{ y: textY }}
            className="flex-1 z-30 pr-8"
          >
            <h2 
              className="text-4xl lg:text-5xl xl:text-6xl font-bold text-muteza-dark leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              WHERE<br />SCIENCE<br />MEETS<br />NATURE
            </h2>
          </motion.div>

          {/* Center - Serum Product (nearly fixed, subtle movement) */}
          <div className="relative shrink-0">
            {/* Flopet - Left side of serum (fast parallax) */}
            <motion.div
              style={{ y: decorY }}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="absolute -left-28 lg:-left-44 top-[50%] z-50"
            >
              <img
                src="/images/flopet.png"
                alt="Floral decoration"
                className="w-48 h-48 lg:w-72 lg:h-72 object-contain"
              />
            </motion.div>

            {/* Serum */}
            <motion.div
              style={{ y: serumY }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-20"
            >
              <img
                src="/images/serum.png"
                alt="Personalized Serum"
                className="w-64 h-80 lg:w-80 lg:h-[450px] object-contain drop-shadow-2xl rotate-[32deg]"
              />
            </motion.div>

            {/* Peelpet - Right side of serum (fast parallax) */}
            <motion.div
              style={{ y: decorY }}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="absolute -right-28 lg:-right-44 top-[50%] z-50"
            >
              <img
                src="/images/peelpet.png"
                alt="Petal decoration"
                className="w-48 h-48 lg:w-72 lg:h-72 object-contain"
              />
            </motion.div>
          </div>

          {/* Right Side - Description */}
          <motion.div
            style={{ y: textY }}
            className="flex-1 z-30 pl-8"
          >
            <p className="text-muteza-gray text-lg lg:text-xl leading-relaxed max-w-md ml-auto">
              Each and every formula contains ingredients in the dosages that will do the most for your skin right now. 
              Your formula keeps changing as your skin changes!
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
