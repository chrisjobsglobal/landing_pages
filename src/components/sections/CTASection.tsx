"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 bg-muteza-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background Image */}
          <div className="relative h-[500px] lg:h-[600px]">
            <Image
              src="/assets/images/cta-footer.jpg"
              alt="Get Your Serum Now"
              fill
              className="object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-black/50 to-transparent" />
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 flex flex-col justify-center px-8 lg:px-16"
          >
            <h2 
              className="text-4xl lg:text-6xl font-bold text-white max-w-lg leading-tight mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              READY TO TRANSFORM YOUR SKIN?
            </h2>
            <Link
              href="#product"
              className="inline-flex items-center gap-3 text-white text-lg font-medium group"
            >
              <span className="border-b-2 border-white pb-1">SEE PRODUCT</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
