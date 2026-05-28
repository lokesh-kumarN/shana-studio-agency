"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Fintech Dashboard",
    category: "UI/UX Design",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
  },

  {
    title: "Restaurant Website",
    category: "Web Development",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
  },

  {
    title: "Fashion Branding",
    category: "Brand Identity",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative py-28 overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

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
            Our Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Featured Projects
          </h2>

          <p className="text-slate-400 mt-6 leading-relaxed">
            Explore some of our recent projects crafted
            with creativity, strategy, and cutting-edge design.
          </p>

        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-20">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -12 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >

              {/* Image */}
              <div className="relative overflow-hidden">

                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={600}
                  className="h-[420px] w-full object-cover group-hover:scale-110 transition-all duration-700"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

                {/* Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">

                  <button className="bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 rounded-full font-medium shadow-lg shadow-purple-500/20 hover:scale-105 transition-all duration-300">
                    View Project
                  </button>

                </div>

              </div>

              {/* Content */}
              <div className="p-6">

                <span className="text-sm text-purple-400 uppercase tracking-wider">
                  {project.category}
                </span>

                <h3 className="text-2xl font-semibold mt-3">
                  {project.title}
                </h3>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}