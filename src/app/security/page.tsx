import React from "react";
import { Card } from "@/components/ui/Card";
import { ShieldCheck, Lock, Server, FileCheck } from "lucide-react";

export const metadata = {
  title: "Security Policy | LogicLoop",
};

export default function SecurityPolicyPage() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-900/30 rounded-full mb-6">
            <ShieldCheck className="w-8 h-8 text-green-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Security & Compliance</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            We employ enterprise-grade security protocols to ensure your data, AI agents, and workflows are protected at all times.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <div className="flex items-center gap-4 mb-4">
              <Lock className="w-6 h-6 text-brand-400" />
              <h3 className="text-xl font-bold text-white">Authentication & Access</h3>
            </div>
            <p className="text-slate-400 mb-4">All accounts are protected by mandatory strong passwords (hashed via bcrypt) and optional Two-Factor Authentication (2FA). Sessions are managed using secure, HttpOnly JWTs to prevent XSS attacks.</p>
          </Card>

          <Card>
            <div className="flex items-center gap-4 mb-4">
              <Server className="w-6 h-6 text-accent-400" />
              <h3 className="text-xl font-bold text-white">Data Encryption</h3>
            </div>
            <p className="text-slate-400 mb-4">Data is encrypted at rest using AES-256 encryption. All data in transit is secured via HTTPS/SSL. We perform automated daily encrypted backups to secure off-site locations.</p>
          </Card>

          <Card>
            <div className="flex items-center gap-4 mb-4">
              <ShieldCheck className="w-6 h-6 text-yellow-400" />
              <h3 className="text-xl font-bold text-white">Threat Monitoring</h3>
            </div>
            <p className="text-slate-400 mb-4">Our platforms utilize Google reCAPTCHA v3 and hCaptcha to prevent bot attacks. We actively monitor for suspicious login attempts and brute-force attacks, enforcing strict rate limits on APIs.</p>
          </Card>

          <Card>
            <div className="flex items-center gap-4 mb-4">
              <FileCheck className="w-6 h-6 text-green-400" />
              <h3 className="text-xl font-bold text-white">Compliance Frameworks</h3>
            </div>
            <p className="text-slate-400 mb-4">LogicLoop is designed to comply with major data protection regulations including GDPR and CCPA. We provide tools for users to exercise their right to be forgotten and manage cookie consents.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
