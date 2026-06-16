"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Users, BarChart, Settings, ShieldAlert, FileText } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Platform Administration</h1>
            <p className="text-slate-400">Manage users, content, and system analytics.</p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-4">
            <Button variant="outline" className="gap-2 text-slate-300">
              <Settings className="w-4 h-4" /> Platform Settings
            </Button>
            <Button variant="primary" className="gap-2 bg-brand-600">
              <FileText className="w-4 h-4" /> Generate Report
            </Button>
          </div>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-brand-500/10 rounded-lg">
                <Users className="w-6 h-6 text-brand-400" />
              </div>
              <h3 className="text-slate-400 font-medium">Total Users</h3>
            </div>
            <div className="text-3xl font-bold text-white">1,248</div>
            <div className="text-sm text-green-400 mt-2">+12% from last month</div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-purple-500/10 rounded-lg">
                <BarChart className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-slate-400 font-medium">Active Subscriptions</h3>
            </div>
            <div className="text-3xl font-bold text-white">342</div>
            <div className="text-sm text-green-400 mt-2">+5% from last month</div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-yellow-500/10 rounded-lg">
                <ShieldAlert className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-slate-400 font-medium">Security Alerts</h3>
            </div>
            <div className="text-3xl font-bold text-white">3</div>
            <div className="text-sm text-slate-500 mt-2">Requires immediate review</div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <FileText className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-slate-400 font-medium">Job Applications</h3>
            </div>
            <div className="text-3xl font-bold text-white">89</div>
            <div className="text-sm text-slate-500 mt-2">Pending review</div>
          </Card>
        </div>

        {/* Audit Trails and Recent Users */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <h2 className="text-xl font-bold text-white mb-6">Recent User Activity</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-400">
                <thead className="text-xs text-slate-500 uppercase bg-slate-900 border-b border-slate-800">
                  <tr>
                    <th className="px-4 py-3">User</th>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-800">
                    <td className="px-4 py-4 font-medium text-white">jane@example.com</td>
                    <td className="px-4 py-4">Candidate</td>
                    <td className="px-4 py-4"><span className="px-2 py-1 bg-green-500/10 text-green-400 rounded-full text-xs">Active</span></td>
                    <td className="px-4 py-4 text-brand-400 hover:text-brand-300 cursor-pointer">Manage</td>
                  </tr>
                  <tr className="border-b border-slate-800">
                    <td className="px-4 py-4 font-medium text-white">admin@acmecorp.com</td>
                    <td className="px-4 py-4">Client</td>
                    <td className="px-4 py-4"><span className="px-2 py-1 bg-green-500/10 text-green-400 rounded-full text-xs">Active</span></td>
                    <td className="px-4 py-4 text-brand-400 hover:text-brand-300 cursor-pointer">Manage</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-4 font-medium text-white">bot@suspicious.net</td>
                    <td className="px-4 py-4">Unknown</td>
                    <td className="px-4 py-4"><span className="px-2 py-1 bg-red-500/10 text-red-400 rounded-full text-xs">Blocked</span></td>
                    <td className="px-4 py-4 text-brand-400 hover:text-brand-300 cursor-pointer">Manage</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-bold text-white mb-6">System Health & Compliance Logs</h2>
            <div className="space-y-4">
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-800 flex justify-between items-center">
                <div>
                  <p className="text-white font-medium">Daily Encrypted Backup</p>
                  <p className="text-xs text-slate-500">PostgreSQL DB and Media Storage</p>
                </div>
                <span className="text-green-400 text-sm font-medium">Success (2 mins ago)</span>
              </div>
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-800 flex justify-between items-center">
                <div>
                  <p className="text-white font-medium">Failed Login Attempts</p>
                  <p className="text-xs text-slate-500">Anomaly detected from IP 192.168.1.5</p>
                </div>
                <span className="text-yellow-400 text-sm font-medium">Flagged</span>
              </div>
              <div className="p-4 bg-slate-900 rounded-lg border border-slate-800 flex justify-between items-center">
                <div>
                  <p className="text-white font-medium">Terms of Service Signatures</p>
                  <p className="text-xs text-slate-500">12 new legal acceptances tracked</p>
                </div>
                <span className="text-brand-400 text-sm font-medium">Logged</span>
              </div>
            </div>
            <div className="mt-6 text-center">
              <Button variant="ghost" className="w-full text-sm">View All Audit Logs</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
