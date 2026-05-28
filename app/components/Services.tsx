"use client";

import {
  Palette,
  Code,
  Brush,
  TrendingUp,
} from "lucide-react";

import { motion } from "framer-motion";

const services = [
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Creating intuitive interfaces and seamless user experiences for modern digital products.",
  },

  {
    icon: Code,
    title: "Web Development",
    desc: "Building fast, scalable, and responsive websites using modern technologies.",
  },

  {
    icon: Brush,
    title: "Brand Identity",
    desc: "Designing memorable brands that connect emotionally with customers.",
  },

  {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "Helping businesses grow through strategic online marketing solutions.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-28 overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="section-container relative z-10">

        {/* Heading */}
        <motion.div
          className="text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <p className="text-purple-400 uppercase tracking-widest font-semibold">
            Our Expertise
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Services We Provide
          </h2>

          <p className="text-slate-400 mt-6 leading-relaxed">
            We combine creativity, strategy, and technology
            to build impactful digital experiences that elevate brands.
          </p>

        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:-translate-y-3 hover:border-purple-500/50 transition-all duration-500 overflow-hidden"
              >

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-blue-500/0 group-hover:from-purple-500/10 group-hover:to-blue-500/10 transition-all duration-500"></div>

                <div className="relative z-10">

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20">

                    <Icon size={30} />

                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-semibold mt-8">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 mt-5 leading-relaxed">
                    {service.desc}
                  </p>

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}