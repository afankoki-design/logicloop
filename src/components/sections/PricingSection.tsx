"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

export function PricingSection() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Get started with AI-powered tools at no cost.",
      features: ["1 AI Portfolio", "5 Job Applications/mo", "Basic Resume Analyzer", "Community Support"],
      highlight: false,
      cta: "Get Started Free",
    },
    {
      name: "Basic",
      price: "$19",
      period: "/ month",
      description: "For active job seekers who need a competitive edge.",
      features: ["3 AI Portfolios", "Unlimited Applications", "AI Resume Analyzer", "Job Match Score", "Email Support"],
      highlight: false,
      cta: "Start Basic",
    },
    {
      name: "Pro",
      price: "$49",
      period: "/ month",
      description: "Everything you need to stand out and land your dream role.",
      features: ["Unlimited Portfolios", "Priority AI Job Matching", "AI Cover Letter Writer", "Interview Prep AI", "Custom Domain", "Priority Support"],
      highlight: true,
      cta: "Go Pro",
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "For teams, agencies, and HR departments at scale.",
      features: ["Team Management", "Bulk Resume Screening", "ATS Integration", "Custom AI Training", "SLA Guarantee", "Dedicated Account Manager"],
      highlight: false,
      cta: "Contact Sales",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple, Transparent Pricing</h2>
          <p className="text-slate-400 text-lg">
            Start free and upgrade as your career grows. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <Card className={`h-full flex flex-col ${plan.highlight ? 'border-brand-500 shadow-brand-500/20 shadow-2xl relative bg-gradient-to-b from-brand-950/30 to-slate-900' : ''}`}>
                {plan.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-500 to-accent-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-extrabold text-brand-400">{plan.price}</span>
                    <span className="text-slate-500 text-sm">{plan.period}</span>
                  </div>
                  <p className="text-slate-400 text-sm">{plan.description}</p>
                </div>
                
                <div className="flex-grow">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                        <span className="text-slate-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Button variant={plan.highlight ? "primary" : "outline"} className="w-full">
                  {plan.cta}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

