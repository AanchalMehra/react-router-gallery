import React from 'react';

export default function Privacy() {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-sm border border-slate-200 rounded-2xl flex flex-col h-[80vh]">
        {/* Fixed Header */}
        <div className="p-8 border-b border-slate-100">
          <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
          <p className="text-slate-400 text-sm mt-2">Last Updated: March 11, 2026</p>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 pt-0 custom-scrollbar">
          <div className="space-y-8 mt-6 text-slate-600 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-3">1. Information Collection</h2>
              <p>We collect information you provide directly to us, such as when you create an account, subscribe to our newsletter, or contact support. This includes Name, Email, and any uploaded metadata.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-3">2. Log Data & Analytics</h2>
              <p>When you visit our gallery, our servers automatically record information that your browser sends. This includes your IP address, browser type, referring pages, and time spent on specific photographs.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-3">3. Data Retention</h2>
              <p>We retain personal information for as long as necessary to provide the services you have requested, or for other essential purposes such as complying with our legal obligations and resolving disputes.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-3">4. Security Measures</h2>
              <p>We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the Internet is 100% secure.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-3">5. Third-Party Links</h2>
              <p>Occasionally, at our discretion, we may include or offer third-party products or services on our website. These third-party sites have separate and independent privacy policies.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}