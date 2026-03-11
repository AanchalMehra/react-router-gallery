import React from 'react';

export default function Terms() {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-sm border border-slate-200 rounded-2xl flex flex-col h-[80vh]">
        <div className="p-8 border-b border-slate-100">
          <h1 className="text-3xl font-bold text-slate-900">Terms of Service</h1>
          <p className="text-slate-400 text-sm mt-2">Agreement to Terms</p>
        </div>

        <div className="flex-1 overflow-y-auto p-8 pt-0 custom-scrollbar">
          <div className="space-y-8 mt-6 text-slate-600 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-3">1. Acceptance of Terms</h2>
              <p>By accessing MyApp, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this site.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-3">2. Use License</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Permission is granted to temporarily download one copy of the materials for personal, non-commercial transitory viewing only.</li>
                <li>You may not modify or copy the materials.</li>
                <li>You may not use the materials for any commercial purpose or public display.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-3">3. Disclaimer</h2>
              <p>The materials on MyApp's website are provided on an 'as is' basis. MyApp makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties of merchantability.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-3">4. Limitations</h2>
              <p>In no event shall MyApp or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit) arising out of the use or inability to use the materials on MyApp's website.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-3">5. Governing Law</h2>
              <p>These terms and conditions are governed by and construed in accordance with the laws of the State of New York and you irrevocably submit to the exclusive jurisdiction of the courts in that State.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}