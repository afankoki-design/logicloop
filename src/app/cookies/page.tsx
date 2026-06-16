import React from "react";

export const metadata = {
  title: "Cookie Policy | LogicLoop",
};

export default function CookiePolicyPage() {
  return (
    <div className="pt-24 pb-24 min-h-screen bg-slate-950 text-slate-300">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-8">Cookie Policy</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-sm text-slate-500 mb-8">Last Updated: October 2024</p>
          
          <h2 className="text-2xl text-white font-bold mt-8 mb-4">1. What Are Cookies</h2>
          <p>
            As is common practice with almost all professional websites, this site uses cookies, which are tiny files that are downloaded to your computer, to improve your experience. This page describes what information they gather, how we use it and why we sometimes need to store these cookies.
          </p>

          <h2 className="text-2xl text-white font-bold mt-8 mb-4">2. The Cookies We Set</h2>
          <ul className="list-disc pl-5 space-y-2 mb-6">
            <li><strong>Account related cookies:</strong> If you create an account with us then we will use cookies for the management of the signup process and general administration.</li>
            <li><strong>Login related cookies:</strong> We use cookies when you are logged in so that we can remember this fact. This prevents you from having to log in every single time you visit a new page.</li>
            <li><strong>Security cookies:</strong> Essential for protecting against CSRF attacks and maintaining secure sessions via JWT tokens.</li>
          </ul>

          <h2 className="text-2xl text-white font-bold mt-8 mb-4">3. Third Party Cookies</h2>
          <p>
            In some special cases we also use cookies provided by trusted third parties. This site uses Google Analytics for understanding how you use the site. We also use CAPTCHA cookies to prevent bot attacks.
          </p>
        </div>
      </div>
    </div>
  );
}
