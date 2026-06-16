import React from "react";

export const metadata = {
  title: "Terms of Service | LogicLoop",
};

export default function TermsOfServicePage() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950 text-slate-300">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-8">Terms of Service</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-sm text-slate-500 mb-8">Last Updated: October 2024</p>
          
          <h2 className="text-2xl text-white font-bold mt-8 mb-4">1. Agreement to Terms</h2>
          <p>
            By accessing or using the LogicLoop platform, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service.
          </p>

          <h2 className="text-2xl text-white font-bold mt-8 mb-4">2. Platform Rules & Service Limitations</h2>
          <p>
            You agree not to use the service for any illegal or unauthorized purpose. You must not, in the use of the service, violate any laws in your jurisdiction. LogicLoop provides AI automation systems and agents "as is". We do not guarantee uninterrupted service, though our SLA guarantees 99.9% uptime for Enterprise tiers.
          </p>

          <h2 className="text-2xl text-white font-bold mt-8 mb-4">3. User Responsibilities</h2>
          <p>
            You are responsible for safeguarding the password that you use to access the service and for any activities or actions under your password. LogicLoop requires the use of Two-Factor Authentication (2FA) for all Admin and Client dashboard access.
          </p>

          <h2 className="text-2xl text-white font-bold mt-8 mb-4">4. Intellectual Property</h2>
          <p>
            The Service and its original content, features, and functionality are and will remain the exclusive property of LogicLoop and its licensors. Custom workflows and AI prompts developed specifically for your business become your intellectual property upon final payment.
          </p>
        </div>
      </div>
    </div>
  );
}
