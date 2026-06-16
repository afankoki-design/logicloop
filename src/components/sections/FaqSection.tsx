"use client";

import React from "react";
import { Accordion } from "../ui/Accordion";

export function FaqSection() {
  const faqs = [
    {
      title: "What is AI Automation?",
      content: "AI Automation involves using artificial intelligence models to perform tasks that typically require human intelligence, combined with workflow tools to connect different software applications. This creates autonomous systems that can read emails, process data, draft responses, and update CRMs without manual intervention."
    },
    {
      title: "How much time can we actually save?",
      content: "Depending on the process, clients typically see a 40-80% reduction in time spent on manual tasks. For example, an automated lead qualification and onboarding system can save a sales team upwards of 20 hours per week."
    },
    {
      title: "Is my data secure?",
      content: "Absolutely. We adhere to strict security protocols. When using LLMs like OpenAI or Claude, we ensure data privacy settings are configured so your proprietary data is not used to train public models. We also offer self-hosted solutions for enterprise clients."
    },
    {
      title: "Do we need technical knowledge to use the systems you build?",
      content: "No. We design user-friendly interfaces and provide comprehensive training. Once deployed, the systems run seamlessly in the background. We also offer ongoing support and maintenance to handle any technical adjustments."
    },
    {
      title: "How long does it take to implement?",
      content: "A Starter project (single workflow) usually takes 1-2 weeks. More complex Growth or Business implementations can take 4-8 weeks depending on the number of integrations and custom AI agent requirements."
    }
  ];

  return (
    <section className="py-24 bg-slate-900/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
          <p className="text-slate-400 text-lg">
            Everything you need to know about our services and how AI automation can transform your business.
          </p>
        </div>

        <Accordion items={faqs} />
      </div>
    </section>
  );
}
