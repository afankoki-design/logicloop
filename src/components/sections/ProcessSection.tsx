"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, PenTool, Code, Rocket, HeadphonesIcon } from "lucide-react";

export function ProcessSection() {
  const steps = [
    { title: "Upload Resume", description: "Drop in your CV or paste text. Our AI instantly parses your skills, experience, and projects.", icon: <Search className="w-6 h-6 text-white" /> },
    { title: "AI Builds Portfolio", description: "In seconds, LogicLoop generates a beautiful, responsive portfolio tailored to your unique profile.", icon: <PenTool className="w-6 h-6 text-white" /> },
    { title: "AI Matches Jobs", description: "Our semantic engine scans thousands of live listings to surface roles that perfectly match your skills.", icon: <Code className="w-6 h-6 text-white" /> },
    { title: "Apply & Track", description: "Apply with one click and track every application, interview, and follow-up from your smart dashboard.", icon: <Rocket className="w-6 h-6 text-white" /> },
    { title: "Get Hired", description: "Use AI interview prep, cover letter generation, and salary insights to seal the deal.", icon: <HeadphonesIcon className="w-6 h-6 text-white" /> },
  ];

  return (
    <section className="py-24 bg-slate-900/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">How LogicLoop Works</h2>
          <p className="text-slate-400 text-lg">
            From resume to hired — our AI handles every step of the journey seamlessly.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row items-center mb-12 last:mb-0 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1 w-full md:w-1/2" />
              
              {/* Center Dot */}
              <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-brand-600 border-4 border-slate-950 z-10 shadow-lg shadow-brand-500/30">
                {step.icon}
              </div>

              {/* Content Box */}
              <div className={`flex-1 w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-16 text-center md:text-right" : "md:pl-16 text-center md:text-left"} mt-8 md:mt-0`}>
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl hover:border-brand-500/30 transition-colors">
                  <div className="text-brand-500 font-bold mb-2">Step 0{index + 1}</div>
                  <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
                  <p className="text-slate-400">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
