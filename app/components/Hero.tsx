"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-32"
    >

      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="section-container relative z-10 grid md:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-purple-400 font-semibold mb-4 tracking-widest uppercase">
            Creative Digital Agency
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">

            Crafting Modern

            <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
              {" "}Digital Experiences
            </span>

          </h1>

          <p className="text-slate-400 mt-8 text-lg leading-relaxed max-w-xl">
            Shana Studio helps brands build stunning websites,
            powerful branding, and engaging digital experiences
            that inspire customers and drive growth.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-5">

            <a
  href="#portfolio"
  className="bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-4 rounded-full font-medium hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/30 inline-block"
>
  View Work
</a>
<a
  href="#contact"
  className="border border-slate-700 px-8 py-4 rounded-full hover:bg-slate-900 transition-all duration-300 inline-block"
>
  Get Started
</a>
          </div>

          {/* Stats */}
          <div className="flex gap-10 mt-14">

            <div>
              <h3 className="text-3xl font-bold">120+</h3>
              <p className="text-slate-400 mt-1">
                Projects Completed
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">80+</h3>
              <p className="text-slate-400 mt-1">
                Happy Clients
              </p>
            </div>

          </div>

        </motion.div>

        {/* Right Image */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 blur-2xl opacity-30 rounded-3xl"></div>

          <Image
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            alt="Hero Image"
            width={700}
            height={700}
            priority
            className="relative rounded-3xl object-cover border border-slate-800 shadow-2xl"
          />

        </motion.div>

      </div>
    </section>
  );
}