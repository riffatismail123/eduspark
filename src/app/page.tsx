// src/app/page.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";

export default function Home() {
  const subjects = [
    { name: "English", icon: "🅰️", color: "bg-orange-400", href: "/english" },
    { name: "اردو", icon: "📗", color: "bg-green-500", href: "/urdu" },
    { name: "Maths", icon: "🔢", color: "bg-blue-500", href: "/math" },
  ];

  return (
    <div className="flex flex-col items-center justify-between min-h-screen p-4">
      
      {/* Header */}
      <header className="text-center mt-6">
        <p className="text-xs tracking-widest uppercase font-bold text-purple-600 mb-2">
          Riffat's Creation
        </p>

        <motion.h1
          initial={{ backgroundPosition: "0% 50%" }}
          animate={{ backgroundPosition: "100% 50%" }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear",
          }}
          className="
            text-5xl md:text-6xl font-extrabold
            bg-linear-to-r from-amber-400 via-pink-400 to-purple-500
            bg-size-[200%_200%]
            bg-clip-text text-transparent
            drop-shadow-lg
            mb-4
          "
        >
          EduSpark
        </motion.h1>

        <div className="text-2xl text-sky-500 font-mono">
          <TypeAnimation
            sequence={[
              "Learn English...",
              1200,
              "اردو سیکھیں...",
              1200,
              "Master Math...",
              1200,
            ]}
            repeat={Infinity}
          />
        </div>
      </header>

      {/* Subject Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-14">
        {subjects.map((sub, i) => (
          <Link href={sub.href} key={i}>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 2 }}
              whileTap={{ scale: 0.9 }}
              className={`${sub.color} p-8 rounded-3xl shadow-2xl cursor-pointer border-4 border-white text-center w-64`}
            >
              <span className="text-7xl mb-4 block">{sub.icon}</span>
              <h2 className="text-3xl font-black text-white">{sub.name}</h2>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Footer */}
      <footer className="mb-4 text-sm text-gray-400 text-center">
        © 2026 EduSpark — All rights reserved @riffat.ismail
      </footer>
    </div>
  );
}
