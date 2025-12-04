import React, { useState, useEffect } from 'react';
import { performSeoAudit } from '../services/geminiService';
import {type SeoAuditResult } from '../types';
import { CheckCircle, XCircle, AlertTriangle, Globe } from 'lucide-react';

interface SeoAuditProps {
    defaultUrl?: string;
}

export const SeoAudit: React.FC<SeoAuditProps> = ({ defaultUrl }) => {
  const [url, setUrl] = useState(defaultUrl || '');
  const [result, setResult] = useState<SeoAuditResult | null>(null);
  const [loading, setLoading] = useState(false);

  // Update local state if prop changes
  useEffect(() => {
    if(defaultUrl) setUrl(defaultUrl);
  }, [defaultUrl]);

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    // Simulating URL fetch by passing the URL itself to the AI prompt to "imagine" or fetch if it had browser capability, 
    // or the user can paste text.
    const auditData = await performSeoAudit(url);
    setResult(auditData);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Technical SEO Audit</h2>
        <p className="text-slate-400">Scan any webpage for performance, mobile, and on-page issues.</p>
      </div>

      <div className="bg-dark-900 p-8 rounded-2xl border border-dark-800 shadow-2xl">
        <form onSubmit={handleAudit} className="flex gap-4">
            <div className="relative flex-1">
                <Globe className="absolute left-4 top-3.5 text-slate-500" size={20} />
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Enter URL (e.g. https://example.com) or Paste HTML content"
                    className="w-full bg-dark-950 border border-dark-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-brand-500 outline-none"
                />
            </div>
            <button
                type="submit"
                disabled={loading}
                className="bg-brand-600 hover:bg-brand-500 text-white px-8 py-3 rounded-xl font-bold transition-all disabled:opacity-50"
            >
                {loading ? 'Scanning...' : 'Run Audit'}
            </button>
        </form>
      </div>

      {result && (
        <div className="animate-fade-in space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Score Card */}
                <div className="col-span-1 bg-dark-900 border border-dark-800 rounded-xl p-8 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-900/20 to-transparent"></div>
                    <h3 className="text-slate-400 font-medium mb-4 relative z-10">Health Score</h3>
                    <div className="relative z-10 w-32 h-32 rounded-full border-8 border-dark-800 flex items-center justify-center">
                        <div 
                            className={`absolute inset-0 rounded-full border-8 ${result.score > 80 ? 'border-emerald-500' : result.score > 50 ? 'border-yellow-500' : 'border-red-500'}`}
                            style={{ clipPath: `inset(0 0 ${100 - result.score}% 0)`}} // Simple visual hack for progress
                        ></div>
                        <span className="text-4xl font-bold text-white">{result.score}</span>
                    </div>
                </div>

                {/* Issues List */}
                <div className="col-span-2 bg-dark-900 border border-dark-800 rounded-xl p-6">
                    <h3 className="text-lg font-bold mb-4 flex items-center">
                        <AlertTriangle className="text-yellow-500 mr-2" size={20} />
                        Critical Issues Found ({result.issues.length})
                    </h3>
                    <ul className="space-y-3">
                        {result.issues.map((issue, idx) => (
                            <li key={idx} className="flex items-start bg-dark-950 p-3 rounded-lg border border-dark-800">
                                <XCircle className="text-red-500 mr-3 mt-0.5 shrink-0" size={18} />
                                <span className="text-slate-300 text-sm">{issue}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-dark-900 border border-dark-800 rounded-xl p-6">
                    <h3 className="text-lg font-bold mb-4 flex items-center">
                        <CheckCircle className="text-emerald-500 mr-2" size={20} />
                        Passed Checks
                    </h3>
                    <ul className="space-y-2">
                        {result.goodPoints.map((point, idx) => (
                            <li key={idx} className="flex items-center text-sm text-slate-400">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2"></span>
                                {point}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-dark-900 border border-dark-800 rounded-xl p-6">
                    <h3 className="text-lg font-bold mb-4">Metadata Preview</h3>
                    <div className="bg-white p-4 rounded-lg">
                        <div className="text-[#1a0dab] text-xl truncate hover:underline cursor-pointer font-sans">
                            {result.titleTag || "No Title Found"}
                        </div>
                        <div className="text-[#006621] text-sm truncate font-sans">
                            {url || "https://example.com"}
                        </div>
                        <div className="text-[#545454] text-sm mt-1 font-sans line-clamp-2">
                            {result.metaDescription || "No meta description found. Google will generate one from the content."}
                        </div>
                    </div>
                    <p className="text-xs text-slate-500 mt-2 text-center">SERP Preview (Google Desktop)</p>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};