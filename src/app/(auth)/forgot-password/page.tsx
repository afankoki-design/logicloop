"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-8">
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center justify-center shadow-lg">
                <ShieldAlert className="text-yellow-400 w-7 h-7" />
              </div>
            </div>
            <h2 className="text-center text-2xl font-extrabold text-white mb-2">
              Forgot Your Password?
            </h2>
            <p className="text-center text-slate-400 mb-8 text-sm">
              Enter your email address and we will send you a secure OTP and a link to reset your password.
            </p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-500" />
                  </div>
                  <input
                    type="email"
                    required
                    className="block w-full pl-10 pr-3 py-3 border border-slate-700 rounded-xl bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div>
                <Button variant="primary" className="w-full h-12 text-lg">
                  Send Recovery Link
                </Button>
              </div>
            </form>
          </div>
          
          <div className="px-8 py-4 bg-slate-950/50 border-t border-slate-800 text-center">
            <p className="text-sm text-slate-400">
              Remember your password?{" "}
              <Link href="/login" className="font-medium text-brand-400 hover:text-brand-300 transition-colors">
                Back to sign in
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
