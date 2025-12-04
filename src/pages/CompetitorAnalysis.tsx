
import React, { useState } from 'react';
import { analyzeCompetitor } from '../services/geminiService';
import {type Organization } from '../types';
import { Swords, Check, X, ArrowUp, AlertTriangle } from 'lucide-react';

interface Props {
  org: Organization;
}

export const CompetitorAnalysis: React.FC<Props> = ({ org }) => {
  const [competitorUrl, setCompetitorUrl] = useState('');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!competitorUrl) return;
    setLoading(true);
    const result = await analyzeCompetitor(org.name, competitorUrl);
    setData(result);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-2">Competitor Analysis</h2>
          <p className="text-slate-400">Benchmark your brand against market rivals using AI-driven SWOT analysis.</p>
        </div>
      </div>

      <div className="bg-dark-900 border border-dark-800 rounded-xl p-8">
        <form onSubmit={handleAnalyze} className="flex gap-4">
           <div className="relative flex-1">
             <Swords className="absolute left-4 top-3.5 text-slate-500" size={20} />
             <input 
               type="url"
               value={competitorUrl}
               onChange={e => setCompetitorUrl(e.target.value)}
               placeholder="Enter competitor website URL (e.g. https://competitor.com)"
               className="w-full bg-dark-950 border border-dark-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-brand-500 outline-none"
             />
           </div>
           <button 
             type="submit"
             disabled={loading}
             className="bg-brand-600 hover:bg-brand-500 text-white px-8 py-3 rounded-xl font-bold transition-all disabled:opacity-50"
           >
             {loading ? 'Analyzing...' : 'Compare'}
           </button>
        </form>
      </div>

      {data && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
           {/* Strengths */}
           <div className="bg-dark-900 border border-dark-800 rounded-xl p-6 hover:border-emerald-500/50 transition-colors">
              <h3 className="text-emerald-500 font-bold mb-4 flex items-center text-lg">
                <Check className="mr-2" /> Strengths (vs Competitor)
              </h3>
              <ul className="space-y-3">
                 {data.strengths?.map((item: string, i: number) => (
                   <li key={i} className="flex items-start text-slate-300">
                     <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 mr-3 shrink-0"></span>
                     {item}
                   </li>
                 ))}
              </ul>
           </div>

           {/* Weaknesses */}
           <div className="bg-dark-900 border border-dark-800 rounded-xl p-6 hover:border-red-500/50 transition-colors">
              <h3 className="text-red-500 font-bold mb-4 flex items-center text-lg">
                <X className="mr-2" /> Weaknesses
              </h3>
              <ul className="space-y-3">
                 {data.weaknesses?.map((item: string, i: number) => (
                   <li key={i} className="flex items-start text-slate-300">
                     <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 mr-3 shrink-0"></span>
                     {item}
                   </li>
                 ))}
              </ul>
           </div>

           {/* Opportunities */}
           <div className="bg-dark-900 border border-dark-800 rounded-xl p-6 hover:border-blue-500/50 transition-colors">
              <h3 className="text-blue-500 font-bold mb-4 flex items-center text-lg">
                <ArrowUp className="mr-2" /> Opportunities
              </h3>
              <ul className="space-y-3">
                 {data.opportunities?.map((item: string, i: number) => (
                   <li key={i} className="flex items-start text-slate-300">
                     <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 shrink-0"></span>
                     {item}
                   </li>
                 ))}
              </ul>
           </div>

           {/* Threats */}
           <div className="bg-dark-900 border border-dark-800 rounded-xl p-6 hover:border-yellow-500/50 transition-colors">
              <h3 className="text-yellow-500 font-bold mb-4 flex items-center text-lg">
                <AlertTriangle className="mr-2" /> Threats
              </h3>
              <ul className="space-y-3">
                 {data.threats?.map((item: string, i: number) => (
                   <li key={i} className="flex items-start text-slate-300">
                     <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 mr-3 shrink-0"></span>
                     {item}
                   </li>
                 ))}
              </ul>
           </div>
        </div>
      )}
    </div>
  );
};
