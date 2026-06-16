"use client";

import React from "react";
import Link from "next/link";
import { Cpu, Globe, MessageCircle, Share2 } from "lucide-react";
import { Button } from "../ui/Button";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand & Newsletter */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <Cpu className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">LogicLoop</span>
            </Link>
            <p className="text-slate-400 text-sm mb-6">
              Automate Smarter. We design AI agents and scalable systems that save time and accelerate growth.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                <Share2 className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-slate-400 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link href="/portfolio" className="text-slate-400 hover:text-white text-sm transition-colors">Portfolio</Link></li>
              <li><Link href="/case-studies" className="text-slate-400 hover:text-white text-sm transition-colors">Case Studies</Link></li>
              <li><Link href="/pricing" className="text-slate-400 hover:text-white text-sm transition-colors">Pricing Plans</Link></li>
              <li><Link href="/blog" className="text-slate-400 hover:text-white text-sm transition-colors">Blog & Resources</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              <li><Link href="/services" className="text-slate-400 hover:text-white text-sm transition-colors">AI Automation</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-white text-sm transition-colors">Custom Chatbots</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-white text-sm transition-colors">Workflow Automation</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-white text-sm transition-colors">CRM Integration</Link></li>
              <li><Link href="/services" className="text-slate-400 hover:text-white text-sm transition-colors">AI Agents</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4">
              Get the latest insights on AI automation delivered to your inbox.
            </p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <Button variant="primary" size="sm" className="w-full">Subscribe</Button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} LogicLoop. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
