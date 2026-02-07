// src/app/urdu/page.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function UrduPage() {
  const options = ["انار", "بلی", "گیند", "آم"];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      className="min-h-screen p-6 flex flex-col items-center bg-emerald-100"
      dir="rtl"
    >
      {/* Header */}
      <div className="w-full max-w-md flex justify-between items-center mb-8">
        <Link
          href="/"
          className="text-4xl hover:scale-125 transition-transform"
        >
          🏠
        </Link>

        <h1 className="text-3xl font-black text-emerald-700 tracking-wide">
          اردو مزہ
        </h1>

        <div className="text-3xl animate-bounce">🌙</div>
      </div>

      {/* Card */}
      <motion.div
        drag
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        className="bg-white p-8 rounded-[40px] shadow-2xl border-b-8 border-emerald-300 w-full max-w-lg text-center relative"
      >
        <span className="absolute -top-10 left-1/2 -translate-x-1/2 text-6xl">
          🥭
        </span>

        <h2 className="text-2xl font-bold text-gray-700 mt-6 leading-relaxed">
          کون سا لفظ حرف{" "}
          <span className="text-red-500 text-4xl">ا</span>{" "}
          سے شروع ہوتا ہے؟
        </h2>

        <div className="grid grid-cols-2 gap-4 mt-8">
          {options.map((item) => (
            <motion.button
              key={item}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="bg-emerald-500 text-white py-4 rounded-2xl text-xl font-bold shadow-lg border-b-4 border-emerald-700 active:border-b-0"
            >
              {item}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
