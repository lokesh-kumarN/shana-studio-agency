"use client";

import { motion } from "framer-motion";

const particles = [
  { x: 100, y: 200 },
  { x: 300, y: 500 },
  { x: 600, y: 100 },
  { x: 900, y: 400 },
  { x: 1200, y: 150 },
  { x: 1400, y: 600 },
  { x: 500, y: 700 },
  { x: 750, y: 250 },
  { x: 1000, y: 550 },
  { x: 1300, y: 350 },
];

export default function BackgroundEffects() {
  return (
    <div className="fixed inset-0 overflow-hidden -z-10">

      {particles.map((particle, index) => (

        <motion.div
          key={index}
          className="absolute w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 opacity-20"

          initial={{
            x: particle.x,
            y: particle.y,
          }}

          animate={{
            y: [particle.y, particle.y - 80, particle.y + 50],
            x: [particle.x, particle.x + 50, particle.x - 50],
          }}

          transition={{
            duration: 10 + index,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />

      ))}

    </div>
  );
}