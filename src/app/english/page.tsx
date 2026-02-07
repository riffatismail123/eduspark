// src/app/english/page.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function EnglishPage() {
  const options = ["Apple", "Ant", "Ball", "Cat"];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      className="min-h-screen p-6 flex flex-col items-center bg-sky-100"
    >
      {/* Header */}
      <div className="w-full max-w-md flex justify-between items-center mb-8">
        <Link
          href="/"
          className="text-4xl hover:scale-125 transition-transform"
        >
          🏠
        </Link>
        <h1 className="text-3xl font-black text-blue-600 tracking-wide">
          ENGLISH FUN
        </h1>
        <div className="text-3xl animate-bounce">🎈</div>
      </div>

      {/* Card */}
      <motion.div
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        className="bg-white p-8 rounded-[40px] shadow-2xl border-b-8 border-blue-300 w-full max-w-lg text-center relative"
      >
        <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-6xl">
          🍎
        </span>

        <h2 className="text-2xl font-bold text-gray-700 mt-6">
          Which word starts with letter{" "}
          <span className="text-red-500 text-4xl">A</span>?
        </h2>

        <div className="grid grid-cols-2 gap-4 mt-8">
          {options.map((item) => (
            <motion.button
              key={item}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-500 text-white py-4 rounded-2xl text-xl font-bold shadow-lg border-b-4 border-blue-700 active:border-b-0"
            >
              {item}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
