
import React, { useState } from 'react';
import { generateAdCopy } from '../services/geminiService';
import {type Organization } from '../types';
import { Megaphone,  } from 'lucide-react';

interface Props {
  org: Organization;
}

export const AdCreator: React.FC<Props> = ({ org }) => {
  const [platform, setPlatform] = useState('Google Ads');
  const [product, setProduct] = useState(org.name);
  const [usp, setUsp] = useState('');
  const [result, setResult] = useState<{headline: string, primaryText: string, description?: string, cta: string} | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if(!usp) return;
    setLoading(true);
    const data = await generateAdCopy(platform, product, usp);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
      <div className="space-y-6">
        <div>
           <h2 className="text-3xl font-bold mb-2">Ad Campaign Creator</h2>
           <p className="text-slate-400">Generate high-CTR ad copy for Google and Facebook.</p>
        </div>

        <div className="bg-dark-900 border border-dark-800 rounded-xl p-6 space-y-4">
           <div>
             <label className="block text-sm font-medium text-slate-300 mb-2">Platform</label>
             <div className="flex gap-2">
                {['Google Ads', 'Facebook Ads', 'LinkedIn Ads'].map(p => (
                   <button
                     key={p}
                     onClick={() => setPlatform(p)}
                     className={`px-4 py-2 rounded-lg text-sm border transition-all ${platform === p ? 'bg-brand-600 border-brand-500 text-white' : 'bg-dark-950 border-dark-800 text-slate-400'}`}
                   >
                     {p}
                   </button>
                ))}
             </div>
           </div>

           <div>
             <label className="block text-sm font-medium text-slate-300 mb-2">Product Name</label>
             <input 
               type="text"
               value={product}
               onChange={e => setProduct(e.target.value)}
               className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
             />
           </div>

           <div>
             <label className="block text-sm font-medium text-slate-300 mb-2">Unique Selling Point (USP)</label>
             <textarea 
               value={usp}
               onChange={e => setUsp(e.target.value)}
               placeholder="e.g. 50% off for new customers, Free Shipping, #1 Rated Tool"
               className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white h-24 resize-none focus:ring-2 focus:ring-brand-500 outline-none"
             />
           </div>

           <button
             onClick={handleCreate}
             disabled={loading || !usp}
             className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 rounded-lg transition-colors"
           >
             {loading ? 'Generating...' : 'Create Ad Copy'}
           </button>
        </div>
      </div>

      <div className="flex items-center justify-center bg-dark-950 p-4">
         {result ? (
           <div className="w-full max-w-md animate-fade-in-up">
              <h3 className="text-slate-400 text-sm font-bold mb-4 uppercase tracking-wider text-center">Preview: {platform}</h3>
              
              {platform.includes('Google') ? (
                <div className="bg-white p-4 rounded-lg shadow-lg font-sans">
                   <div className="flex items-center space-x-2 mb-1">
                      <span className="text-black font-bold text-xs border border-black px-1 rounded-sm">Ad</span>
                      <span className="text-xs text-slate-600">{org.website.replace('https://', '')}</span>
                   </div>
                   <div className="text-[#1a0dab] text-xl hover:underline cursor-pointer mb-1">
                      {result.headline}
                   </div>
                   <div className="text-slate-600 text-sm">
                      {result.description || result.primaryText}
                   </div>
                </div>
              ) : (
                <div className="bg-white border border-slate-200 rounded-lg overflow-hidden font-sans">
                   <div className="p-3 flex items-center space-x-2">
                      <div className="w-8 h-8 bg-slate-200 rounded-full"></div>
                      <div>
                         <p className="font-bold text-sm text-slate-900">{org.name}</p>
                         <p className="text-xs text-slate-500">Sponsored</p>
                      </div>
                   </div>
                   <div className="px-3 pb-2 text-sm text-slate-900">
                      {result.primaryText}
                   </div>
                   <div className="h-48 bg-slate-100 flex items-center justify-center text-slate-400">
                      [ Ad Image Placeholder ]
                   </div>
                   <div className="bg-slate-50 p-3 flex justify-between items-center border-t border-slate-100">
                      <div>
                         <p className="text-xs text-slate-500 uppercase">{org.website.replace('https://', '')}</p>
                         <p className="font-bold text-slate-900 text-sm">{result.headline}</p>
                      </div>
                      <button className="bg-slate-200 text-slate-800 px-4 py-1.5 rounded text-sm font-medium">
                        {result.cta}
                      </button>
                   </div>
                </div>
              )}
           </div>
         ) : (
            <div className="text-center text-slate-600">
              <Megaphone size={48} className="mx-auto mb-4 opacity-20" />
              <p>Ad preview will appear here.</p>
            </div>
         )}
      </div>
    </div>
  );
};
