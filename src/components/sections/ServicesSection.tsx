"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "../ui/Card";
import { Bot, Workflow, MessageSquareCode, Database, Zap } from "lucide-react";

export function ServicesSection() {
  const services = [
    {
      title: "AI Automation",
      description: "End-to-end automation of your business processes using cutting-edge AI models to eliminate repetitive tasks.",
      icon: <Bot className="w-8 h-8 text-brand-400" />,
    },
    {
      title: "Custom Chatbots",
      description: "Intelligent conversational agents trained on your proprietary data to support customers and capture leads 24/7.",
      icon: <MessageSquareCode className="w-8 h-8 text-accent-400" />,
    },
    {
      title: "Workflow Automation",
      description: "Connect your favorite apps via Make or n8n to ensure seamless data flow across your entire tech stack.",
      icon: <Workflow className="w-8 h-8 text-blue-400" />,
    },
    {
      title: "CRM Integration",
      description: "Automate your sales pipeline by syncing AI-qualified leads directly into HubSpot, Salesforce, or Pipedrive.",
      icon: <Database className="w-8 h-8 text-purple-400" />,
    },
    {
      title: "AI Agents",
      description: "Autonomous agents that can execute complex multi-step tasks, research, and make decisions on your behalf.",
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
    },
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Services That Scale Your Business</h2>
          <p className="text-slate-400 text-lg">
            We don't just build software; we engineer autonomous systems designed to optimize every facet of your operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
