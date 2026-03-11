import React from 'react';

export default function Cookies() {
  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-sm border border-slate-200 rounded-2xl flex flex-col h-[80vh]">
        <div className="p-8 border-b border-slate-100">
          <h1 className="text-3xl font-bold text-slate-900">Cookie Policy</h1>
          <p className="text-slate-400 text-sm mt-2">How we use trackers</p>
        </div>

        <div className="flex-1 overflow-y-auto p-8 pt-0 custom-scrollbar text-slate-600 leading-relaxed">
          <div className="space-y-8 mt-6">
            <p>This Cookie Policy explains how MyApp uses cookies and similar technologies to recognize you when you visit our website. It explains what these technologies are and why we use them.</p>

            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-4">Types of Cookies We Use</h2>
              <div className="overflow-x-auto border border-slate-100 rounded-lg">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="p-4 border-b">Cookie Type</th>
                      <th className="p-4 border-b">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-4 border-b font-medium">Necessary</td>
                      <td className="p-4 border-b">Essential for you to browse the website and use its features.</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-b font-medium">Preference</td>
                      <td className="p-4 border-b">Allow a website to remember choices you have made in the past.</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-b font-medium">Statistics</td>
                      <td className="p-4 border-b">Collect information about how you use a website, like which pages you visited.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-slate-800 mb-3">How can I control cookies?</h2>
              <p>You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality may be restricted.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}