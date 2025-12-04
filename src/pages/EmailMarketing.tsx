
import React, { useState } from 'react';
import { generateEmailSequence } from '../services/geminiService';
import {type Organization } from '../types';
import { Mail,  Sparkles, Copy } from 'lucide-react';

interface Props {
  org: Organization;
}

export const EmailMarketing: React.FC<Props> = ({ org }) => {
  const [goal, setGoal] = useState('Welcome Series');
  const [audience, setAudience] = useState('New Subscribers');
  const [product, setProduct] = useState(org.name);
  const [emails, setEmails] = useState<{subject: string, body: string}[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateEmailSequence(product, audience, goal);
    setEmails(result);
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-140px)]">
      {/* Config Panel */}
      <div className="lg:col-span-1 bg-dark-900 border border-dark-800 rounded-xl p-6 h-fit">
        <h2 className="text-2xl font-bold mb-4 flex items-center">
          <Mail className="mr-2 text-brand-500" />
          Email Campaigns
        </h2>
        <p className="text-slate-400 text-sm mb-6">Generate high-converting email sequences customized for your audience.</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Campaign Goal</label>
            <select 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
            >
              <option>Welcome Series</option>
              <option>Product Launch</option>
              <option>Abandoned Cart Recovery</option>
              <option>Weekly Newsletter</option>
              <option>Re-engagement</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Target Audience</label>
            <input 
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Product / Service</label>
            <input 
              type="text"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full mt-4 bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center"
          >
            {loading ? <Sparkles className="animate-spin" /> : 'Generate Sequence'}
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-2 space-y-6 overflow-y-auto pr-2">
        {emails.length === 0 ? (
           <div className="flex flex-col items-center justify-center h-64 text-slate-500 border-2 border-dashed border-dark-800 rounded-xl">
             <Mail size={48} className="mb-4 opacity-20" />
             <p>Configure and generate your email campaign.</p>
           </div>
        ) : (
           emails.map((email, i) => (
             <div key={i} className="bg-white text-slate-800 rounded-xl overflow-hidden shadow-lg animate-fade-in-up">
               <div className="bg-slate-100 p-4 border-b border-slate-200 flex justify-between items-center">
                 <div>
                    <span className="text-xs font-bold text-slate-500 uppercase">Email #{i+1}</span>
                    <h3 className="font-bold text-lg">{email.subject}</h3>
                 </div>
                 <button onClick={() => navigator.clipboard.writeText(email.body)} className="text-slate-400 hover:text-brand-600">
                    <Copy size={18} />
                 </button>
               </div>
               <div className="p-6 font-sans whitespace-pre-wrap leading-relaxed text-sm">
                 {email.body}
               </div>
             </div>
           ))
        )}
      </div>
    </div>
  );
};
