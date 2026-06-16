"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

export function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "$299–$999",
      description: "Perfect for small businesses looking to automate a single workflow.",
      features: ["Single automation setup", "Basic chatbot integration", "Email support", "1 workflow revision"],
      highlight: false,
    },
    {
      name: "Growth",
      price: "$999–$2,999",
      description: "For growing teams needing multiple workflows and complex integrations.",
      features: ["Multiple workflows", "Advanced CRM integrations", "Custom AI agent", "Priority support", "Monthly performance report"],
      highlight: true,
    },
    {
      name: "Business",
      price: "$2,999–$7,999",
      description: "Comprehensive automation across departments with tailored AI agents.",
      features: ["AI agents + CRM automation", "Unlimited workflows", "Dedicated account manager", "Custom dashboard", "24/7 technical support"],
      highlight: false,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Full business automation ecosystem designed for enterprise scale.",
      features: ["Full business ecosystem", "On-premise deployment options", "Custom LLM fine-tuning", "SLA guarantees", "Weekly strategy calls"],
      highlight: false,
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Transparent Pricing</h2>
          <p className="text-slate-400 text-lg">
            Invest in systems that generate exponential ROI. Choose a plan that fits your current needs and scale seamlessly.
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
            >
              <Card className={`h-full flex flex-col ${plan.highlight ? 'border-brand-500 shadow-brand-500/20 shadow-2xl relative' : ''}`}>
                {plan.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-500 to-accent-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="text-xl font-semibold text-brand-400 mb-4">{plan.price}</div>
                  <p className="text-slate-400 text-sm">{plan.description}</p>
                </div>
                
                <div className="flex-grow">
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-brand-500 shrink-0" />
                        <span className="text-slate-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Button variant={plan.highlight ? "primary" : "outline"} className="w-full">
                  {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
