"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { User, Briefcase, Sparkles, CheckCircle2 } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const handleNext = () => setStep((s) => Math.min(s + 1, 3));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));
  
  const handleComplete = () => {
    // Mock save profile data and redirect
    router.push("/dashboard/client");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-2xl">
        {/* Progress Tracker */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-800 rounded" />
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-brand-500 rounded transition-all duration-300"
              style={{ width: `${((step - 1) / 2) * 100}%` }}
            />
            
            {[1, 2, 3].map((i) => (
              <div 
                key={i}
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                  step >= i ? "bg-brand-500 text-white shadow-lg shadow-brand-500/30" : "bg-slate-800 text-slate-400"
                }`}
              >
                {step > i ? <CheckCircle2 className="w-5 h-5" /> : i}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 px-1 text-xs font-medium text-slate-400">
            <span>Personal</span>
            <span className="text-center">Preferences</span>
            <span>Complete</span>
          </div>
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden p-8 sm:p-10"
        >
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-brand-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-brand-400" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Set up your profile</h2>
                <p className="text-slate-400">Tell us a bit about yourself to personalize your experience.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Job Title / Role</label>
                <input type="text" className="block w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="e.g. Operations Manager" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Short Bio</label>
                <textarea rows={3} className="block w-full px-4 py-3 border border-slate-700 rounded-xl bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="I'm looking to automate..." />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-accent-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8 text-accent-400" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Your Interests</h2>
                <p className="text-slate-400">What brings you to LogicLoop today?</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["Workflow Automation", "Custom Chatbots", "CRM Integration", "Data Scraping", "Hiring AI Talent", "Finding AI Jobs"].map((interest) => (
                  <label key={interest} className="flex items-center p-4 border border-slate-700 rounded-xl cursor-pointer hover:bg-slate-800 transition-colors">
                    <input type="checkbox" className="w-5 h-5 text-brand-600 bg-slate-950 border-slate-700 rounded focus:ring-brand-500" />
                    <span className="ml-3 text-sm font-medium text-slate-300">{interest}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 text-center py-8">
              <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-12 h-12 text-green-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">You're all set!</h2>
              <p className="text-slate-400 max-w-md mx-auto mb-8">
                Your profile has been configured successfully. Let's head over to your dashboard and get started.
              </p>
            </div>
          )}

          <div className="flex justify-between mt-10 pt-6 border-t border-slate-800">
            {step > 1 ? (
              <Button variant="outline" onClick={handleBack} className="border-slate-700 text-slate-300">
                Back
              </Button>
            ) : (
              <div></div> // Empty div for flex spacing
            )}
            
            {step < 3 ? (
              <Button variant="primary" onClick={handleNext}>
                Continue
              </Button>
            ) : (
              <Button variant="primary" onClick={handleComplete}>
                Go to Dashboard
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
