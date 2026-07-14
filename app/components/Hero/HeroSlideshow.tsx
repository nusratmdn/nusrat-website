"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/images/hero1.jpg",
  "/images/hero2.jpg",
  "/images/hero3.jpg",
  "/images/hero4.jpg",
];

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 6500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 -z-20 overflow-hidden">

      <AnimatePresence mode="wait">

        <motion.img
          key={images[current]}
          src={images[current]}
          alt="Hero Background"

          initial={{
            opacity: 0,
            scale: 1,
          }}

          animate={{
            opacity: 1,
            scale: 1.08,
          }}

          exit={{
            opacity: 0,
          }}

          transition={{
            duration: 2,
            ease: "easeInOut",
          }}

          className="absolute inset-0 h-full w-full object-cover"
        />

      </AnimatePresence>

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/70" />

    </div>
  );
}