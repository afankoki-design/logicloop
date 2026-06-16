"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Activity, CreditCard, MessageSquare, CheckCircle2, Clock } from "lucide-react";

export default function ClientDashboard() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-white mb-2">Client Overview</h1>
          <p className="text-slate-400">Welcome back, Acme Corp. Here is the status of your AI automation projects.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-slate-900 border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-900/50 rounded-xl flex items-center justify-center border border-brand-800/50">
                <Activity className="w-5 h-5 text-brand-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Active Projects</p>
                <p className="text-2xl font-bold text-white">2</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-900/50 rounded-xl flex items-center justify-center border border-green-800/50">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Completed Workflows</p>
                <p className="text-2xl font-bold text-white">14</p>
              </div>
            </div>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-900/50 rounded-xl flex items-center justify-center border border-yellow-800/50">
                <CreditCard className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Outstanding Invoices</p>
                <p className="text-2xl font-bold text-white">$2,450</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Projects List */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-white">Current Projects</h2>
            
            <Card>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Zendesk AI Triage Agent</h3>
                  <p className="text-sm text-slate-400">Automating ticket categorization and initial response.</p>
                </div>
                <span className="px-3 py-1 bg-brand-500/10 text-brand-400 rounded-full text-xs font-semibold uppercase tracking-wider border border-brand-500/20">
                  In Progress
                </span>
              </div>
              <div className="mb-4">
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className="text-slate-400">Development Phase</span>
                  <span className="text-white font-medium">65%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div className="bg-brand-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                <div className="text-sm text-slate-500 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Est. Completion: Oct 30, 2024
                </div>
                <Button variant="outline" size="sm">View Details</Button>
              </div>
            </Card>

            <Card>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">HubSpot CRM Integration</h3>
                  <p className="text-sm text-slate-400">Syncing lead data from Make.com webhooks.</p>
                </div>
                <span className="px-3 py-1 bg-yellow-500/10 text-yellow-400 rounded-full text-xs font-semibold uppercase tracking-wider border border-yellow-500/20">
                  Testing
                </span>
              </div>
              <div className="mb-4">
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className="text-slate-400">QA Phase</span>
                  <span className="text-white font-medium">90%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                <div className="text-sm text-slate-500 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Est. Completion: Oct 18, 2024
                </div>
                <Button variant="outline" size="sm">View Details</Button>
              </div>
            </Card>
          </div>

          {/* Communication & Actions */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-white">Recent Messages</h2>
            <Card className="bg-slate-900 border-slate-800">
              <div className="space-y-4">
                <div className="flex gap-4 border-b border-slate-800 pb-4">
                  <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-brand-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">LogicLoop PM (Alex)</p>
                    <p className="text-slate-400 text-sm mt-1">We need the API keys for Zendesk by tomorrow to proceed with testing.</p>
                    <p className="text-slate-500 text-xs mt-2">2 hours ago</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center shrink-0">
                    <CreditCard className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Billing Department</p>
                    <p className="text-slate-400 text-sm mt-1">Invoice #INV-2024-089 has been generated for Phase 1 completion.</p>
                    <p className="text-slate-500 text-xs mt-2">Yesterday</p>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Button variant="primary" className="w-full">Open Support Ticket</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
