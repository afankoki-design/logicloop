"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { ArrowRight, Bot, Sparkles, Shield, Users, Briefcase } from "lucide-react";
import Link from "next/link";

const stats = [
  { label: "Portfolios Created", value: "12,400+", icon: <Sparkles className="w-4 h-4" /> },
  { label: "Jobs Matched", value: "38,900+", icon: <Briefcase className="w-4 h-4" /> },
  { label: "Happy Members", value: "9,200+", icon: <Users className="w-4 h-4" /> },
  { label: "AI Secure", value: "100%", icon: <Shield className="w-4 h-4" /> },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export function HeroSection() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-10">
      {/* Layered background gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -left-[15%] w-[60%] h-[60%] rounded-full bg-brand-600/25 blur-[140px]" />
        <div className="absolute top-[10%] -right-[15%] w-[50%] h-[70%] rounded-full bg-accent-600/20 blur-[140px]" />
        <div className="absolute -bottom-[20%] left-[15%] w-[70%] h-[50%] rounded-full bg-brand-800/15 blur-[140px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {mounted && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="container relative z-10 mx-auto px-4 md:px-6 text-center max-w-5xl"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/25 text-brand-300 text-sm font-medium backdrop-blur-sm shadow-lg shadow-brand-500/10">
              <Bot className="w-4 h-4" />
              <span>The First AI-Automated Career Platform</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.08]"
          >
            Your Portfolio & Career{" "}
            <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-400 to-accent-500">
              Powered by AI
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed"
          >
            Build stunning portfolios instantly, let our AI match you with dream jobs,
            and automate your entire career progression with LogicLoop.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link href="/portfolio/builder">
              <Button size="lg" className="w-full sm:w-auto gap-2 group shadow-xl shadow-brand-500/20 hover:shadow-brand-500/40 transition-shadow">
                <Sparkles className="w-4 h-4" />
                Create AI Portfolio
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/jobs">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto gap-2 backdrop-blur-sm border-slate-700 hover:border-brand-500/50 transition-colors">
                Find AI Matched Jobs
              </Button>
            </Link>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-slate-900/60 border border-slate-800/80 backdrop-blur-md rounded-2xl p-4 hover:border-brand-500/40 transition-colors shadow-lg"
              >
                <div className="flex items-center justify-center gap-1.5 text-brand-400 text-xs font-medium mb-2">
                  {stat.icon}
                  <span>{stat.label}</span>
                </div>
                <div className="text-2xl font-extrabold text-white">{stat.value}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
