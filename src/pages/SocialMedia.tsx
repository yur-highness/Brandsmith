import React, { useState } from 'react';
import { generateSocialIdeas } from '../services/geminiService';
import { Calendar, Plus, Instagram, Linkedin,Twitter,  } from 'lucide-react';



export const SocialMedia: React.FC = () => {
  const [ideaTopic, setIdeaTopic] = useState('');
  const [platform, setPlatform] = useState('Instagram');
  const [generatedIdeas, setGeneratedIdeas] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!ideaTopic) return;
    setLoading(true);
    const ideas = await generateSocialIdeas(ideaTopic, platform);
    setGeneratedIdeas(ideas);
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
      {/* Generator */}
      <div className="lg:col-span-1 flex flex-col h-full bg-dark-900 border border-dark-800 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-dark-800">
           <h3 className="text-xl font-bold mb-1">Post Generator</h3>
           <p className="text-sm text-slate-400">Create viral captions instantly.</p>
        </div>
        
        <div className="p-6 space-y-4">
           <div>
             <label className="text-xs uppercase text-slate-500 font-bold mb-2 block">Platform</label>
             <div className="flex gap-2">
               {['Instagram', 'LinkedIn', 'Twitter'].map(p => (
                 <button 
                   key={p}
                   onClick={() => setPlatform(p)}
                   className={`px-3 py-2 rounded-lg text-sm border ${platform === p ? 'bg-brand-600 border-brand-500 text-white' : 'bg-dark-950 border-dark-800 text-slate-400'}`}
                 >
                   {p}
                 </button>
               ))}
             </div>
           </div>
           
           <div>
              <label className="text-xs uppercase text-slate-500 font-bold mb-2 block">What's the post about?</label>
              <textarea 
                className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white h-24 resize-none focus:ring-2 focus:ring-brand-500 outline-none"
                placeholder="e.g. Launching our new summer collection with a 20% discount"
                value={ideaTopic}
                onChange={(e) => setIdeaTopic(e.target.value)}
              />
           </div>
           
           <button 
             onClick={handleGenerate}
             disabled={loading || !ideaTopic}
             className="w-full bg-white text-dark-950 font-bold py-2.5 rounded-lg hover:bg-slate-200 transition-colors disabled:opacity-50"
           >
             {loading ? 'Magic happening...' : 'Generate Captions'}
           </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-dark-950/30">
           {generatedIdeas.map((idea, i) => (
             <div key={i} className="bg-dark-800 p-4 rounded-lg text-sm text-slate-300 relative group border border-transparent hover:border-brand-500 transition-all">
                <p>{idea}</p>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="bg-brand-600 text-white p-1 rounded hover:bg-brand-500" title="Schedule">
                     <Plus size={14} />
                   </button>
                </div>
             </div>
           ))}
        </div>
      </div>

      {/* Calendar */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex justify-between items-center">
           <h2 className="text-2xl font-bold">Content Calendar</h2>
           <div className="flex space-x-2">
              <button className="p-2 bg-dark-900 border border-dark-800 rounded-lg hover:bg-dark-800 text-slate-400">
                <Calendar size={20} />
              </button>
              <button className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg font-medium flex items-center text-sm">
                <Plus size={16} className="mr-2" /> New Post
              </button>
           </div>
        </div>

        <div className="bg-dark-900 border border-dark-800 rounded-xl p-6">
           <div className="grid grid-cols-7 gap-4 text-center mb-4">
             {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
               <div key={d} className="text-slate-500 text-sm font-medium uppercase">{d}</div>
             ))}
           </div>
           <div className="grid grid-cols-7 gap-4">
             {Array.from({length: 31}).map((_, i) => (
               <div key={i} className={`min-h-[100px] bg-dark-950 border border-dark-800 rounded-lg p-2 ${i < 7 ? '' : 'opacity-50'}`}>
                 <div className="text-right text-xs text-slate-600 mb-2">{i + 1}</div>
                 {i === 1 && (
                   <div className="bg-[#1DA1F2]/20 text-[#1DA1F2] text-xs p-1.5 rounded mb-1 border border-[#1DA1F2]/30 flex items-center">
                     <Twitter size={12} className="mr-1" /> Thread
                   </div>
                 )}
                 {i === 3 && (
                   <div className="bg-[#E1306C]/20 text-[#E1306C] text-xs p-1.5 rounded mb-1 border border-[#E1306C]/30 flex items-center">
                     <Instagram size={12} className="mr-1" /> Reel
                   </div>
                 )}
                 {i === 14 && (
                   <div className="bg-[#0A66C2]/20 text-[#0A66C2] text-xs p-1.5 rounded mb-1 border border-[#0A66C2]/30 flex items-center">
                     <Linkedin size={12} className="mr-1" /> Post
                   </div>
                 )}
               </div>
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};
