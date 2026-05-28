"use client";

import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
  id="contact"
  className="relative py-28 overflow-hidden scroll-mt-32"
>

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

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
            Contact Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Let&apos;s Work Together
          </h2>

          <p className="text-slate-400 mt-6 leading-relaxed">
            Have a project idea or want to collaborate?
            Reach out to us and let&apos;s create something amazing together.
          </p>

        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mt-20">

          {/* Contact Cards */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            {/* Email */}
            <div className="flex items-center gap-5 bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6">

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">

                <Mail size={24} />

              </div>

              <div>

                <h3 className="text-xl font-semibold">
                  Email Us
                </h3>

                <p className="text-slate-400 mt-1">
                  hello@shanastudio.com
                </p>

              </div>

            </div>

            {/* Phone */}
            <div className="flex items-center gap-5 bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6">

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">

                <Phone size={24} />

              </div>

              <div>

                <h3 className="text-xl font-semibold">
                  Call Us
                </h3>

                <p className="text-slate-400 mt-1">
                  +91 98765 43210
                </p>

              </div>

            </div>

            {/* Address */}
            <div className="flex items-center gap-5 bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6">

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">

                <MapPin size={24} />

              </div>

              <div>

                <h3 className="text-xl font-semibold">
                  Visit Us
                </h3>

                <p className="text-slate-400 mt-1">
                  Chennai, Tamil Nadu
                </p>

              </div>

            </div>

          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8"
          >

            <form className="space-y-6">

              <div>

                <label className="block mb-3 text-sm text-slate-300">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-2xl p-4 outline-none focus:border-purple-500"
                />

              </div>

              <div>

                <label className="block mb-3 text-sm text-slate-300">
                  Your Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-2xl p-4 outline-none focus:border-purple-500"
                />

              </div>

              <div>

                <label className="block mb-3 text-sm text-slate-300">
                  Your Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className="w-full bg-slate-950/50 border border-white/10 rounded-2xl p-4 outline-none focus:border-purple-500"
                />

              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-blue-500 py-4 rounded-2xl font-semibold"
              >
                Send Message
              </button>

            </form>

          </motion.div>

        </div>

      </div>

    </section>
  );
}