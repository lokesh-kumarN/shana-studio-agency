"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-xl border-b border-white/10">

      <div className="section-container flex items-center justify-between py-5">

        {/* Logo */}
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
          Shana Studio
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-sm font-medium">

          <li>
            <a
              href="#hero"
              className="hover:text-purple-400 transition-all"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#services"
              className="hover:text-purple-400 transition-all"
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="#portfolio"
              className="hover:text-purple-400 transition-all"
            >
              Portfolio
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-purple-400 transition-all"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Desktop Button */}
<button
  onClick={() => {
    const section = document.getElementById("contact");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  }}
  className="hidden md:block bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 rounded-full font-medium hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/20"
>

  Let&apos;s Talk

</button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
        >

          {isOpen ? <X size={28} /> : <Menu size={28} />}

        </button>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>

        {isOpen && (

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-white/10"
          >

            <div className="section-container py-8 flex flex-col gap-6 text-center">

              <a
                href="#hero"
                onClick={() => setIsOpen(false)}
                className="hover:text-purple-400 transition-all"
              >
                Home
              </a>

              <a
                href="#services"
                onClick={() => setIsOpen(false)}
                className="hover:text-purple-400 transition-all"
              >
                Services
              </a>

              <a
                href="#portfolio"
                onClick={() => setIsOpen(false)}
                className="hover:text-purple-400 transition-all"
              >
                Portfolio
              </a>

              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="hover:text-purple-400 transition-all"
              >
                Contact
              </a>

             <a
  href="#contact"
  onClick={(e) => {
    e.preventDefault();

    document
      .getElementById("contact")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }}
  className="hidden md:block bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 rounded-full font-medium hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/20"
>
  Let&apos;s Talk
</a>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </nav>
  );
}