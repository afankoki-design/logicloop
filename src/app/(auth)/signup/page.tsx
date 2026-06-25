"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { Cpu, Mail, Lock, User, Briefcase, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function SignupPage() {
  const [role, setRole] = useState<"client" | "candidate">("client");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const router = useRouter();
  const supabase = createClient();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            role: role,
          }
        }
      });

      if (signUpError) throw signUpError;
      
      router.push("/onboarding");
    } catch (err: any) {
      setError(err.message || "Failed to create account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-xl"
      >
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-8">
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 bg-accent-600 rounded-xl flex items-center justify-center shadow-lg shadow-accent-500/20">
                <Cpu className="text-white w-7 h-7" />
              </div>
            </div>
            <h2 className="text-center text-3xl font-extrabold text-white mb-2">
              Create your account
            </h2>
            <p className="text-center text-slate-400 mb-8">
              Join LogicLoop to automate your business or find your next role.
            </p>

            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start">
                <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 mr-3 shrink-0" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            {/* Role Toggle */}
            <div className="flex p-1 mb-8 bg-slate-950 rounded-xl border border-slate-800">
              <button
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${role === "client" ? "bg-slate-800 text-white shadow" : "text-slate-400 hover:text-white"}`}
                onClick={() => setRole("client")}
              >
                I'm a Client
              </button>
              <button
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${role === "candidate" ? "bg-slate-800 text-white shadow" : "text-slate-400 hover:text-white"}`}
                onClick={() => setRole("candidate")}
              >
                I'm a Job Seeker
              </button>
            </div>

            <form className="space-y-5" onSubmit={handleSignup}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">First Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-slate-500" />
                    </div>
                    <input type="text" required value={firstName} onChange={(e) => setFirstName(e.target.value)} className="block w-full pl-10 pr-3 py-3 border border-slate-700 rounded-xl bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500" placeholder="Jane" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Last Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-slate-500" />
                    </div>
                    <input type="text" required value={lastName} onChange={(e) => setLastName(e.target.value)} className="block w-full pl-10 pr-3 py-3 border border-slate-700 rounded-xl bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500" placeholder="Doe" />
                  </div>
                </div>
              </div>

              {role === "client" && (
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Company Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Briefcase className="h-5 w-5 text-slate-500" />
                    </div>
                    <input type="text" required className="block w-full pl-10 pr-3 py-3 border border-slate-700 rounded-xl bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500" placeholder="Acme Corp" />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-500" />
                  </div>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="block w-full pl-10 pr-3 py-3 border border-slate-700 rounded-xl bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500" placeholder="jane@example.com" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-500" />
                  </div>
                  <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="block w-full pl-10 pr-3 py-3 border border-slate-700 rounded-xl bg-slate-950 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500" placeholder="••••••••" />
                </div>
                <div className="mt-2 text-xs text-slate-500">Password must be at least 8 characters and include a number and a special character.</div>
              </div>

              <div className="flex items-start mt-4">
                <div className="flex items-center h-5">
                  <input id="terms" name="terms" type="checkbox" required className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-slate-700 rounded bg-slate-950" />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="terms" className="text-slate-400">
                    I agree to the <Link href="/terms" className="text-brand-400 hover:text-brand-300">Terms of Service</Link> and <Link href="/privacy" className="text-brand-400 hover:text-brand-300">Privacy Policy</Link>.
                  </label>
                </div>
              </div>

              {/* Mock CAPTCHA */}
              <div className="flex items-center justify-center p-4 bg-slate-950 border border-slate-700 rounded-lg">
                <div className="flex items-center">
                  <input type="checkbox" id="captcha" className="w-5 h-5 text-brand-600 bg-slate-900 border-slate-700 rounded focus:ring-brand-500 focus:ring-2" required />
                  <label htmlFor="captcha" className="ml-3 text-sm font-medium text-slate-300">I am not a robot</label>
                </div>
              </div>

              <div className="pt-2">
                <Button variant="primary" className="w-full h-12 text-lg" disabled={isLoading}>
                  {isLoading ? (
                    <span className="flex items-center justify-center">
                      <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      Creating Account...
                    </span>
                  ) : "Create Account"}
                </Button>
              </div>
            </form>
          </div>
          
          <div className="px-8 py-4 bg-slate-950/50 border-t border-slate-800 text-center">
            <p className="text-sm text-slate-400">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-brand-400 hover:text-brand-300 transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
