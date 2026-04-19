"use client";
import { useState } from 'react';

const ACCENT = 'text-emerald-400';

export default function AIOnboardingBuilder() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();
      setResult(data.output || data.error || '');
    } catch {
      setResult('Error generating onboarding plan. Please try again.');
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="border-b border-emerald-900/30 px-8 py-5 flex items-center gap-3">
        <div className={`${ACCENT} text-2xl`}>🚀</div>
        <div>
          <h1 className="text-xl font-bold text-white">AI Onboarding Builder</h1>
          <p className="text-sm text-gray-400">Personalized checklists & training plans for new hires</p>
        </div>
      </div>

      <div className="flex-1 max-w-4xl mx-auto w-full px-6 py-10 flex flex-col gap-6">
        <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 space-y-4">
          <label className={`block text-sm font-semibold ${ACCENT}`}>Describe the Role & New Hire</label>
          <textarea
            className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 text-sm text-gray-100 placeholder-gray-500 resize-y min-h-48 focus:outline-none focus:border-emerald-500 transition-colors"
            placeholder="Describe the role (title, department, seniority level), the new hire's background, and any company-specific requirements. The AI will generate a personalized Day-1 to Day-90 onboarding plan..."
            value={input}
            onChange={e => setInput(e.target.value)}
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-700 disabled:text-gray-500 rounded-xl font-semibold text-sm transition-colors"
          >
            {loading ? 'Building Plan...' : 'Build Onboarding Plan'}
          </button>
        </div>

        {result && (
          <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 space-y-4">
            <h2 className={`text-sm font-semibold ${ACCENT}`}>Onboarding Plan</h2>
            <div className="text-sm text-gray-200 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: '📅', title: 'Day 1–90 Plan', desc: 'Milestone-driven timeline with clear checkpoints' },
            { icon: '🔐', title: 'Tool Access Checklist', desc: 'Software, accounts, and permissions checklist' },
            { icon: '📚', title: 'Training Resources', desc: 'Curated courses, docs, and videos by role' },
            { icon: '👥', title: 'Mentor Assignment', desc: 'Buddy/mentor pairing suggestions' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="bg-gray-800/30 border border-gray-700/40 rounded-xl p-4">
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-sm font-semibold text-gray-100">{title}</div>
              <div className="text-xs text-gray-400 mt-1">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
