"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "../ui/Card";
import { Bot, Workflow, MessageSquareCode, Database, Zap } from "lucide-react";

export function ServicesSection() {
  const services = [
    {
      title: "AI Portfolio Generator",
      description: "Instantly create stunning, responsive portfolios from your resume and project data with our advanced AI builder.",
      icon: <Bot className="w-8 h-8 text-brand-400" />,
    },
    {
      title: "AI Job Matching Engine",
      description: "Our semantic search algorithms connect your unique skills and experience with the perfect job opportunities.",
      icon: <Workflow className="w-8 h-8 text-blue-400" />,
    },
    {
      title: "AI Resume Analyzer",
      description: "Get instant feedback on your resume. Our AI highlights missing skills and suggests improvements for higher ATS scores.",
      icon: <MessageSquareCode className="w-8 h-8 text-accent-400" />,
    },
    {
      title: "AI Content Writer",
      description: "Generate compelling project descriptions, blog posts, and about-me sections optimized for SEO and readability.",
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
    },
    {
      title: "Smart Applications",
      description: "Track all your job applications in one place with AI-driven insights on interview preparation and follow-ups.",
      icon: <Database className="w-8 h-8 text-purple-400" />,
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">AI Tools for Your Career</h2>
          <p className="text-slate-400 text-lg">
            Leverage our suite of AI-powered tools to build your brand, find the perfect job, and advance your career seamlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-slate-900/50 border-slate-800/50 hover:bg-slate-800/50 hover:border-brand-500/50 transition-colors group">
                <div className="w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
