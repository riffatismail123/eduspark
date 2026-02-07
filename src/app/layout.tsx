// src/app/layout.tsx
import "./globals.css";
import { Inter } from "next/font/google";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="relative overflow-x-hidden bg-linear-to-b from-blue-400 to-purple-500 min-h-screen">
        {/* Floating Background Elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-10 left-10 animate-bounce text-6xl">☁️</div>
          <div className="absolute bottom-20 right-20 animate-pulse text-6xl">⭐</div>
          <div className="absolute top-1/2 left-5 animate-spin-slow text-4xl">✏️</div>
          {/* Cartoon Character */}
          <div className="absolute bottom-5 left-10 animate-float text-8xl">🦁</div>
        </div>
        
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}