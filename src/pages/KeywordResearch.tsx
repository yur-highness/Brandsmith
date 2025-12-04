import React, { useState } from 'react';
import { generateKeywordResearch } from '../services/geminiService';
import {type KeywordData } from '../types';
import { Search, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis,  Tooltip, ResponsiveContainer } from 'recharts';

export const KeywordResearch: React.FC = () => {
  const [seed, setSeed] = useState('');
  const [results, setResults] = useState<KeywordData[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seed) return;
    setLoading(true);
    const data = await generateKeywordResearch(seed);
    setResults(data);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Keyword Intelligence</h2>
        <p className="text-slate-400">Discover high-volume, low-competition opportunities.</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 text-slate-500" size={20} />
          <input
            type="text"
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            placeholder="Enter a seed keyword (e.g. 'vegan recipes')"
            className="w-full bg-dark-900 border border-dark-800 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-brand-500 outline-none shadow-lg"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-brand-600 hover:bg-brand-500 text-white px-8 py-3 rounded-xl font-medium transition-all shadow-lg shadow-brand-900/50 disabled:opacity-50"
        >
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
      </form>

      {results.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           {/* Table */}
           <div className="lg:col-span-2 bg-dark-900 rounded-xl border border-dark-800 overflow-hidden">
             <table className="w-full text-left">
               <thead className="bg-dark-950 text-slate-400 text-sm uppercase tracking-wider">
                 <tr>
                   <th className="p-4 font-medium">Keyword</th>
                   <th className="p-4 font-medium text-right">Volume</th>
                   <th className="p-4 font-medium text-center">KD %</th>
                   <th className="p-4 font-medium text-right">CPC</th>
                   <th className="p-4 font-medium">Comp.</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-dark-800">
                 {results.map((k, i) => (
                   <tr key={i} className="hover:bg-dark-800/50 transition-colors">
                     <td className="p-4 font-medium text-white">{k.keyword}</td>
                     <td className="p-4 text-right text-slate-300">{k.searchVolume.toLocaleString()}</td>
                     <td className="p-4 text-center">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                            k.difficulty < 30 ? 'bg-emerald-500/10 text-emerald-500' :
                            k.difficulty < 70 ? 'bg-yellow-500/10 text-yellow-500' :
                            'bg-red-500/10 text-red-500'
                        }`}>
                            {k.difficulty}
                        </span>
                     </td>
                     <td className="p-4 text-right text-slate-300">${k.cpc.toFixed(2)}</td>
                     <td className="p-4 text-slate-400 text-sm">{k.competition}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>

           {/* Visualization */}
           <div className="space-y-6">
              <div className="bg-dark-900 rounded-xl border border-dark-800 p-6 h-64">
                <h3 className="text-sm font-bold text-slate-400 mb-4 uppercase">Volume vs Difficulty</h3>
                <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={results}>
                     <XAxis dataKey="keyword" hide />
                     <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} 
                        itemStyle={{ color: '#e2e8f0' }}
                        cursor={{fill: '#1e293b'}}
                     />
                     <Bar dataKey="searchVolume" name="Volume" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                     <Bar dataKey="difficulty" name="Diff" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                   </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-brand-900/20 border border-brand-500/20 rounded-xl p-6">
                <div className="flex items-start space-x-3">
                   <AlertCircle className="text-brand-500 flex-shrink-0" size={24} />
                   <div>
                      <h4 className="font-bold text-brand-400">AI Insight</h4>
                      <p className="text-sm text-brand-200 mt-1">
                        Based on these metrics, <strong>"{results.sort((a,b) => a.difficulty - b.difficulty)[0]?.keyword}"</strong> represents the best "low-hanging fruit" opportunity with decent volume and low competition.
                      </p>
                   </div>
                </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
