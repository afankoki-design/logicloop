"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { ArrowRight, BarChart3, Clock, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function PortfolioPage() {
  const projects = [
    {
      title: "E-Commerce Customer Support Agent",
      client: "Lumina Retail",
      description: "Deployed an AI agent trained on thousands of product SKUs and past tickets, resolving 75% of customer inquiries without human intervention.",
      metrics: [
        { label: "Resolution Time", value: "-80%", icon: <Clock className="w-4 h-4" /> },
        { label: "Cost Savings", value: "$45k/mo", icon: <BarChart3 className="w-4 h-4" /> },
      ],
      tags: ["AI Chatbot", "Zendesk", "OpenAI"],
    },
    {
      title: "Automated Lead Qualification Pipeline",
      client: "Apex Real Estate",
      description: "Built a multi-step workflow connecting Facebook Lead Ads, an AI qualification SMS bot, and HubSpot CRM.",
      metrics: [
        { label: "Lead Conversion", value: "+35%", icon: <Zap className="w-4 h-4" /> },
        { label: "Manual Data Entry", value: "0 hrs", icon: <Clock className="w-4 h-4" /> },
      ],
      tags: ["Workflow Automation", "Make.com", "HubSpot"],
    },
    {
      title: "Invoice Processing OCR System",
      client: "Global Logistics Inc",
      description: "Implemented an automated system that extracts data from vendor PDFs, categorizes expenses, and pushes them to QuickBooks.",
      metrics: [
        { label: "Processing Speed", value: "10x Faster", icon: <Zap className="w-4 h-4" /> },
        { label: "Error Rate", value: "< 0.5%", icon: <BarChart3 className="w-4 h-4" /> },
      ],
      tags: ["AI Agent", "Python", "QuickBooks API"],
    }
  ];

  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">AI Portfolio Templates</h1>
          <p className="text-xl text-slate-400 mb-8">
            Explore beautiful, responsive portfolios generated instantly by our AI. Find your style and build yours today.
          </p>
          <Link href="/portfolio/builder">
            <Button size="lg" className="gap-2">
              <Zap className="w-4 h-4" /> Start AI Builder
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col group">
                <div className="text-sm font-semibold text-brand-400 mb-2 uppercase tracking-wider">{project.client}</div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-300 transition-colors">{project.title}</h3>
                <p className="text-slate-400 mb-8 flex-grow">{project.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {project.metrics.map((metric, mIndex) => (
                    <div key={mIndex} className="bg-slate-950 rounded-lg p-3 border border-slate-800">
                      <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                        {metric.icon}
                        {metric.label}
                      </div>
                      <div className="text-lg font-bold text-white">{metric.value}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.tags.map((tag, tIndex) => (
                    <span key={tIndex} className="px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link href="/contact" className="inline-flex items-center gap-2 text-brand-400 font-medium hover:text-brand-300 transition-colors">
                  Build something similar
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
