// src/app/math/page.tsx (Example)
"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function MathPractice() {
  return (
    <motion.div 
      initial={{ x: "100vw" }} 
      animate={{ x: 0 }} 
      transition={{ type: "spring", stiffness: 50 }}
      className="flex flex-col items-center p-8"
    >
      <header className="w-full max-w-4xl flex justify-between items-center mb-10">
        <Link href="/" className="bg-white p-3 rounded-full shadow-lg">⬅️ Back</Link>
        <h1 className="text-4xl font-bold text-white">Math Practice</h1>
        <div className="bg-yellow-400 px-4 py-2 rounded-xl font-bold">Score: 0</div>
      </header>

      <div className="bg-white w-full max-w-2xl rounded-3xl p-10 shadow-inner border-8 border-blue-200">
        <p className="text-3xl text-center mb-8 font-bold text-gray-700">
          What is 5 + 3?
        </p>
        
        <div className="grid grid-cols-2 gap-4">
          {[6, 8, 10, 7].map((ans) => (
            <button key={ans} className="bg-blue-100 hover:bg-blue-500 hover:text-white transition-all p-6 rounded-2xl text-2xl font-bold text-blue-800">
              {ans}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        animate={{ y: [0, -20, 0] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-10 text-6xl"
      >
        🚀
      </motion.div>
    </motion.div>
  );
}