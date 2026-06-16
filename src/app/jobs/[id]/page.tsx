"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MapPin, Briefcase, DollarSign, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function JobDetailsPage() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <Link href="/jobs" className="inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 font-medium mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Jobs
        </Link>

        <Card className="mb-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-slate-800 pb-8 mb-8">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Senior AI Engineer</h1>
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
                <span className="flex items-center gap-2"><Briefcase className="w-4 h-4" /> Engineering</span>
                <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Remote</span>
                <span className="flex items-center gap-2"><DollarSign className="w-4 h-4" /> $140k - $180k</span>
              </div>
            </div>
            <div>
              <Button variant="primary" size="lg" className="w-full md:w-auto shadow-xl shadow-brand-500/20">
                Apply Now
              </Button>
            </div>
          </div>

          <div className="prose prose-invert max-w-none text-slate-300">
            <h3 className="text-xl font-bold text-white mt-8 mb-4">About the Role</h3>
            <p className="mb-6">
              LogicLoop is seeking a Senior AI Engineer to design, build, and deploy autonomous agents for our enterprise clients. You will work directly with large language models, workflow orchestration tools, and custom Python backends to solve complex automation challenges.
            </p>

            <h3 className="text-xl font-bold text-white mt-8 mb-4">Responsibilities</h3>
            <ul className="list-disc pl-5 mb-6 space-y-2">
              <li>Design and implement multi-agent systems using LangChain or similar frameworks.</li>
              <li>Integrate LLMs (OpenAI, Claude) into existing business workflows (Make, n8n, Zapier).</li>
              <li>Optimize prompts and fine-tune models for specific industry use cases.</li>
              <li>Collaborate with product managers and clients to gather requirements and deliver high-ROI solutions.</li>
            </ul>

            <h3 className="text-xl font-bold text-white mt-8 mb-4">Requirements</h3>
            <ul className="list-disc pl-5 mb-6 space-y-2">
              <li>5+ years of software engineering experience, with heavy emphasis on Python.</li>
              <li>Deep understanding of NLP, transformers, and prompt engineering.</li>
              <li>Experience with cloud platforms (AWS, GCP) and containerization (Docker, Kubernetes).</li>
              <li>Strong problem-solving skills and ability to thrive in a fast-paced environment.</li>
            </ul>
          </div>
          
          <div className="mt-12 border-t border-slate-800 pt-8 flex justify-center">
             <Button variant="primary" size="lg" className="px-12">Apply for this Position</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
