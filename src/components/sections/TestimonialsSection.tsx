"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Senior React Developer",
    company: "Hired at Stripe",
    avatar: "SM",
    rating: 5,
    content:
      "LogicLoop's AI Portfolio Generator created my portfolio in under 2 minutes. The design was stunning and the AI pulled all my projects perfectly from my resume. I landed 3 interviews within a week!",
    color: "from-blue-500 to-brand-600",
  },
  {
    name: "James Okafor",
    role: "Data Scientist",
    company: "Hired at DeepMind",
    avatar: "JO",
    rating: 5,
    content:
      "The AI job matching is insanely accurate. It found positions I didn't even know existed that matched my exact skillset. The interview prep assistant gave me the confidence to ace the rounds.",
    color: "from-accent-500 to-purple-600",
  },
  {
    name: "Priya Sharma",
    role: "Product Manager",
    company: "Hired at Airbnb",
    avatar: "PS",
    rating: 5,
    content:
      "I was skeptical at first, but the AI resume analyzer flagged issues I'd been overlooking for months. After the suggested fixes, my response rate doubled. Best career investment I've ever made.",
    color: "from-emerald-500 to-teal-600",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/20 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm font-medium mb-6">
            <Star className="w-4 h-4 fill-yellow-400" />
            <span>Loved by 9,200+ professionals</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Real Stories, Real Results</h2>
          <p className="text-slate-400 text-lg">
            See how LogicLoop has helped professionals land their dream roles at world-class companies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group relative bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 hover:border-slate-700 transition-all shadow-xl backdrop-blur-sm"
            >
              {/* Quote icon */}
              <div className="absolute top-5 right-5 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-12 h-12 text-brand-400" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-slate-300 leading-relaxed mb-6 relative z-10">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{testimonial.name}</div>
                  <div className="text-xs text-slate-400">{testimonial.role}</div>
                  <div className={`text-xs font-semibold bg-gradient-to-r ${testimonial.color} bg-clip-text text-transparent`}>
                    {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
