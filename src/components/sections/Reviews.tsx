"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Michelle",
    text: "Best first experience with a skincare product! Within 3 days, I saw changes to my skin - improving texture, moisture, and softening of fine lines.",
    hasImage: false,
  },
  {
    name: "Jen",
    text: "It absorbs quickly and leaves my face feeling clean. It seemed to help clear up a few small breakout spots pretty quickly after I started using it.",
    hasImage: false,
  },
  {
    name: "Delilah",
    text: "This has already changed my skin in a month! And the ever changing serum taking into account changes to my skincare regimen and seasonal changes is amazing!",
    hasImage: false,
  },
  {
    name: "Min",
    text: "I don't wear makeup very often, but when I do I go for a natural, no-makeup look. This skin tint and concealer gives exactly that. It helps even out my skin tone and looks very natural.",
    hasImage: true,
    image: "/assets/images/review-1.jpg",
  },
  {
    name: "Casey",
    text: "I don't wear makeup very often, but when I do I go for a natural, no-makeup look. This skin tint and concealer gives exactly that.",
    hasImage: true,
    image: "/assets/images/review-2.jpg",
  },
];

function StarRating() {
  return (
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-muteza-peach text-muteza-peach" />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-white">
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
            className="text-4xl lg:text-6xl font-bold text-muteza-dark"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            REVIEWS
          </h2>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-muteza-cream rounded-3xl overflow-hidden ${
                review.hasImage ? "row-span-2" : ""
              }`}
            >
              {review.hasImage && review.image && (
                <div className="relative h-48">
                  <Image
                    src={review.image}
                    alt={`Review by ${review.name}`}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <StarRating />
                <p className="text-muteza-gray leading-relaxed mb-4">
                  {review.text}
                </p>
                <p className="text-muteza-dark font-semibold">
                  — {review.name}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
