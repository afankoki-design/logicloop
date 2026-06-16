"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { UploadCloud, ShieldCheck, Mail, Cpu } from "lucide-react";

export default function ProfileSetupPage() {
  const [logoUploaded, setLogoUploaded] = useState(false);

  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h1 className="text-3xl font-bold text-white mb-8">Profile & Company Setup</h1>

        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          
          {/* Personal Info */}
          <Card>
            <h2 className="text-xl font-bold text-white mb-6">Personal Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">First Name</label>
                <input type="text" className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-brand-500" defaultValue="Jane" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Last Name</label>
                <input type="text" className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-brand-500" defaultValue="Doe" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Contact Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-slate-500" />
                </div>
                <input type="email" className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-brand-500" defaultValue="jane@example.com" />
              </div>
            </div>
          </Card>

          {/* LogicLoop Logo Automation / Company */}
          <Card>
            <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-brand-400" /> Dynamic Branding (Logo Automation)
            </h2>
            <p className="text-sm text-slate-400 mb-6">Upload your company logo. LogicLoop will automatically generate optimized versions, favicons, and adapt it for dark/light themes via CDN.</p>
            
            <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center bg-slate-950 hover:bg-slate-900 transition-colors cursor-pointer" onClick={() => setLogoUploaded(true)}>
              {logoUploaded ? (
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-brand-500/20 rounded-full flex items-center justify-center mb-4">
                    <ShieldCheck className="w-8 h-8 text-brand-400" />
                  </div>
                  <p className="text-white font-medium">Logo processed and optimized!</p>
                  <p className="text-slate-400 text-sm mt-1">Acme_Corp_Logo.png</p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <UploadCloud className="w-10 h-10 text-slate-500 mb-4" />
                  <p className="text-white font-medium">Click to upload logo</p>
                  <p className="text-slate-500 text-sm mt-2">SVG, PNG, JPG up to 5MB</p>
                </div>
              )}
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">Company Name</label>
              <input type="text" className="w-full bg-slate-950 border border-slate-800 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-brand-500" defaultValue="Acme Corp" />
            </div>
          </Card>

          {/* Security Settings */}
          <Card>
            <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-400" /> Security Center
            </h2>
            <p className="text-sm text-slate-400 mb-6">Manage your security preferences and active sessions.</p>
            
            <div className="flex items-center justify-between py-4 border-b border-slate-800">
              <div>
                <p className="text-white font-medium">Two-Factor Authentication (2FA)</p>
                <p className="text-slate-400 text-sm">Add an extra layer of security to your account.</p>
              </div>
              <Button variant="outline" size="sm">Enable 2FA</Button>
            </div>
            
            <div className="flex items-center justify-between py-4">
              <div>
                <p className="text-white font-medium">Password</p>
                <p className="text-slate-400 text-sm">Last changed 3 months ago</p>
              </div>
              <Button variant="outline" size="sm">Update</Button>
            </div>
          </Card>

          <div className="flex justify-end gap-4">
            <Button variant="ghost">Cancel</Button>
            <Button variant="primary">Save Changes</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
