"use client";
import AnimatedName from "./AnimatedName";
import { motion } from "framer-motion";
export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-6 pt-16">
    
      <div className="max-w-5xl text-center space-y-2">

        <p className="mb-6 text-sm uppercase tracking-[0.55em] text-cyan-300">
          Innovation • AI • Robotics
        </p>

        <AnimatedName />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 2.3,
            duration: 0.8,
          }}
          className="mt-10"
        >
          <h2 className="text-center text-xl md:text-3xl font-semibold leading-snug">
            Helping the Next Generation
            <br />
            Build with AI.
          </h2>

          <p className="mt-6 text-center text-[16px] leading-8 text-gray-400">
            Learn Artificial Intelligence, Robotics and Python to build technology that
            shapes tomorrow.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 3.3,
            duration: 0.8,
          }}
          className="mt-14 flex flex-wrap justify-center gap-6"
        >

          <button className="min-w-[230px] rounded-full bg-cyan-400 px-10 py-5 text-lg font-semibold text-black transition duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,245,255,0.45)]">
            Start Learning
          </button>

          <button className="min-w-[230px] rounded-full border border-white/20 bg-white/5 px-10 py-5 text-lg backdrop-blur-xl transition duration-300 hover:bg-white/10 hover:scale-105">
            View Projects
          </button>

        </motion.div>
      </div>
    </section>
  );
}