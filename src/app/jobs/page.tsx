"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Search, MapPin, Briefcase, DollarSign } from "lucide-react";
import Link from "next/link";

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const jobs = [
    { id: 1, title: "Senior AI Engineer", department: "Engineering", location: "Remote", type: "Full-Time", salary: "$140k - $180k" },
    { id: 2, title: "Automation Architect", department: "Solutions", location: "New York, NY", type: "Full-Time", salary: "$130k - $160k" },
    { id: 3, title: "Product Manager (AI Agents)", department: "Product", location: "San Francisco, CA", type: "Full-Time", salary: "$150k - $190k" },
    { id: 4, title: "Python Developer", department: "Engineering", location: "Remote", type: "Contract", salary: "$80 - $120 / hr" },
  ];

  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Join LogicLoop</h1>
          <p className="text-xl text-slate-400">
            Help us build the autonomous systems of tomorrow. We are looking for top-tier talent in AI, engineering, and automation.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-slate-500" />
            </div>
            <input
              type="text"
              placeholder="Search for jobs by title or keyword..."
              className="w-full pl-14 pr-4 py-4 bg-slate-900 border border-slate-800 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-lg shadow-xl"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Job Listings */}
        <div className="max-w-4xl mx-auto space-y-6">
          {jobs.filter(job => job.title.toLowerCase().includes(searchTerm.toLowerCase())).map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card className="hover:border-brand-500 transition-colors cursor-pointer group">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                      <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {job.department}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                      <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> {job.salary}</span>
                    </div>
                  </div>
                  <div>
                    <Link href={`/jobs/${job.id}`}>
                      <Button variant="outline" className="w-full md:w-auto group-hover:bg-brand-500 group-hover:text-white group-hover:border-brand-500 transition-all">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
