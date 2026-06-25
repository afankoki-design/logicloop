"use client";

import React from "react";
import { useParams } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MapPin, Briefcase, DollarSign, ArrowLeft, AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { JOBS_DATA } from "@/utils/jobs";

export default function JobDetailsPage() {
  const params = useParams();
  const jobId = Number(params?.id);
  const job = JOBS_DATA.find((j) => j.id === jobId);

  // Fallback backup page if job is not found or invalid
  if (!job) {
    const featuredJobs = JOBS_DATA.slice(0, 3);

    return (
      <div className="pt-24 pb-24 min-h-screen bg-slate-950 flex items-center">
        <div className="container mx-auto px-4 lg:px-6 max-w-4xl">
          <Link href="/jobs" className="inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 font-medium mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Jobs
          </Link>

          <Card className="border border-slate-800 bg-slate-900/50 p-8 md:p-12 text-center rounded-2xl mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center border border-red-500/20">
                <AlertCircle className="text-red-400 w-8 h-8" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Job Listing Not Found</h1>
            <p className="text-lg text-slate-400 mb-8 max-w-lg mx-auto">
              This job position may have been filled, removed, or the link you followed is outdated.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/jobs">
                <Button variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-brand-500/20">
                  Browse All Jobs
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-slate-700 text-slate-300">
                  Contact Support
                </Button>
              </Link>
            </div>
          </Card>

          {/* Fallback open roles list */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Other Open Opportunities</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredJobs.map((item) => (
                <Card key={item.id} className="hover:border-brand-500 transition-colors flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{item.title}</h3>
                    <p className="text-xs text-slate-400 mb-4 flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5" /> {item.department}
                    </p>
                    <p className="text-xs text-slate-400 mb-4 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {item.location}
                    </p>
                  </div>
                  <Link href={`/jobs/${item.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-400 hover:text-brand-300">
                    View Role <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <Link href="/jobs" className="inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 font-medium mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Jobs
        </Link>

        <Card className="mb-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-slate-800 pb-8 mb-8">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{job.title}</h1>
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
                <span className="flex items-center gap-2"><Briefcase className="w-4 h-4" /> {job.department}</span>
                <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {job.location}</span>
                <span className="flex items-center gap-2"><DollarSign className="w-4 h-4" /> {job.salary}</span>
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
            <p className="mb-6">{job.description}</p>

            <h3 className="text-xl font-bold text-white mt-8 mb-4">Responsibilities</h3>
            <ul className="list-disc pl-5 mb-6 space-y-2">
              {job.responsibilities.map((resp, index) => (
                <li key={index}>{resp}</li>
              ))}
            </ul>

            <h3 className="text-xl font-bold text-white mt-8 mb-4">Requirements</h3>
            <ul className="list-disc pl-5 mb-6 space-y-2">
              {job.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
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
