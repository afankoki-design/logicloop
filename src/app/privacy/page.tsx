import React from "react";

export const metadata = {
  title: "Privacy Policy | LogicLoop",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950 text-slate-300">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-8">Privacy Policy</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-sm text-slate-500 mb-8">Last Updated: October 2024</p>
          
          <h2 className="text-2xl text-white font-bold mt-8 mb-4">1. Introduction</h2>
          <p>
            Welcome to LogicLoop. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
          </p>

          <h2 className="text-2xl text-white font-bold mt-8 mb-4">2. Data We Collect</h2>
          <p>
            We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
          </p>
          <ul className="list-disc pl-5 space-y-2 mb-6">
            <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
            <li><strong>Contact Data:</strong> includes email address and telephone numbers.</li>
            <li><strong>Technical Data:</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
            <li><strong>Profile Data:</strong> includes your username and password, purchases or orders made by you, your interests, preferences, feedback and survey responses.</li>
          </ul>

          <h2 className="text-2xl text-white font-bold mt-8 mb-4">3. Data Security & AES-256</h2>
          <p>
            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. Data at rest is encrypted using industry-standard AES-256 encryption. Access to your personal data is limited to those employees, agents, contractors and other third parties who have a business need to know.
          </p>

          <h2 className="text-2xl text-white font-bold mt-8 mb-4">4. Your Legal Rights</h2>
          <p>
            Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to request access, correction, erasure, restriction, transfer, to object to processing, to portability of data and (where the lawful ground of processing is consent) to withdraw consent.
          </p>
        </div>
      </div>
    </div>
  );
}
