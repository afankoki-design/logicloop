import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | LogicLoop",
  description: "Learn more about the team behind the ultimate AI career platform.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-24 min-h-screen">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">About LogicLoop</h1>
        <p className="text-xl text-slate-400">
          We are on a mission to democratize career growth through advanced artificial intelligence, 
          bridging the gap between talent and opportunity.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
          <p className="text-slate-400 leading-relaxed mb-6">
            In a world where standing out is harder than ever, we believe everyone deserves a 
            world-class portfolio and the perfect job match. Our AI-driven platform eliminates 
            the friction of job hunting and personal branding, allowing you to focus on what you do best.
          </p>
        </div>
        <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800">
          <h3 className="text-xl font-bold mb-4">Why We Built LogicLoop</h3>
          <ul className="space-y-4 text-slate-400">
            <li className="flex items-start gap-3">
              <span className="text-brand-500 font-bold">•</span>
              <span>To automate the tedious parts of creating a professional portfolio.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-500 font-bold">•</span>
              <span>To provide unbiased, skill-based job matching.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-500 font-bold">•</span>
              <span>To give candidates instant, actionable feedback on their applications.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
