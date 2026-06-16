"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Briefcase, CheckCircle2, Clock, User } from "lucide-react";

export default function CandidateDashboard() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Candidate Dashboard</h1>
            <p className="text-slate-400">Manage your profile and track job applications.</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-slate-300" />
            </div>
            <span className="text-white font-medium">Jane Doe</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Applications */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-white mb-4">Recent Applications</h2>
            
            <Card className="hover:border-slate-800 cursor-default">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-900/50 rounded-xl flex items-center justify-center border border-brand-800/50">
                    <Briefcase className="w-5 h-5 text-brand-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Senior AI Engineer</h3>
                    <p className="text-sm text-slate-400">LogicLoop • Applied on Oct 12, 2024</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-yellow-500/10 text-yellow-400 rounded-full text-sm font-medium border border-yellow-500/20">
                  <Clock className="w-4 h-4" /> Under Review
                </div>
              </div>
            </Card>

            <Card className="hover:border-slate-800 cursor-default">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center border border-slate-700">
                    <Briefcase className="w-5 h-5 text-slate-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Python Developer</h3>
                    <p className="text-sm text-slate-400">LogicLoop • Applied on Sep 01, 2024</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-sm font-medium border border-green-500/20">
                  <CheckCircle2 className="w-4 h-4" /> Interview Scheduled
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column - Profile Summary */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white mb-4">Profile Completeness</h2>
            <Card>
              <div className="mb-4 flex justify-between items-center text-sm">
                <span className="text-slate-300 font-medium">Progress</span>
                <span className="text-brand-400 font-bold">85%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2.5 mb-6">
                <div className="bg-brand-500 h-2.5 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2 text-green-400"><CheckCircle2 className="w-4 h-4" /> Resume uploaded</li>
                <li className="flex items-center gap-2 text-green-400"><CheckCircle2 className="w-4 h-4" /> Contact details verified</li>
                <li className="flex items-center gap-2 text-slate-500"><Clock className="w-4 h-4" /> Add portfolio links (Pending)</li>
              </ul>
              <button className="w-full mt-6 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors font-medium text-sm">
                Complete Profile
              </button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
