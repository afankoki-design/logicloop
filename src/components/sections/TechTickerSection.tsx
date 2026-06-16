"use client";

import React from "react";
import { motion } from "framer-motion";

export function TechTickerSection() {
  const technologies = [
    "OpenAI GPT-4",
    "Claude 3",
    "Make.com",
    "Zapier",
    "n8n",
    "LangChain",
    "Python",
    "Next.js",
    "PostgreSQL",
    "Supabase"
  ];

  // Duplicate the array to create a seamless infinite loop
  const tickerItems = [...technologies, ...technologies];

  return (
    <section className="py-12 border-y border-slate-800/50 bg-slate-900/20 overflow-hidden">
      <div className="container mx-auto px-4 text-center mb-8">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">
          Powered by Industry-Leading Technology
        </p>
      </div>
      
      <div className="relative flex overflow-hidden w-full">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10" />
        
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
          className="flex gap-16 whitespace-nowrap px-8 items-center"
        >
          {tickerItems.map((tech, index) => (
            <div key={index} className="text-2xl font-bold text-slate-700 select-none">
              {tech}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
