import React, { useState } from 'react';
import { generateMarketingContent } from '../services/geminiService';
import { Tone, ContentType } from '../types';
import { Sparkles, Copy, Check, RotateCw, FileText } from 'lucide-react';

export const ContentStudio: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [tone, setTone] = useState<Tone>(Tone.PROFESSIONAL);
  const [type, setType] = useState<ContentType>(ContentType.BLOG);
  const [generatedContent, setGeneratedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setIsLoading(true);
    setCopied(false);
    
    const content = await generateMarketingContent(topic, type, tone, keywords);
    setGeneratedContent(content);
    setIsLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-140px)]">
      {/* Controls */}
      <div className="lg:col-span-1 space-y-6 overflow-y-auto pr-2">
        <div>
          <h2 className="text-3xl font-bold mb-2">AI Content Studio</h2>
          <p className="text-slate-400">Generate SEO-optimized articles, ads, and emails in seconds.</p>
        </div>

        <div className="space-y-4 bg-dark-900 p-6 rounded-xl border border-dark-800">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Content Type</label>
            <select 
              value={type}
              onChange={(e) => setType(e.target.value as ContentType)}
              className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
            >
              {Object.values(ContentType).map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Topic / Title</label>
            <input 
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. The Future of Digital Marketing"
              className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Target Keywords</label>
            <input 
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="Separate with commas"
              className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Tone of Voice</label>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(Tone).map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`p-2 text-xs rounded-lg border transition-all ${
                    tone === t 
                    ? 'bg-brand-600 border-brand-500 text-white' 
                    : 'bg-dark-950 border-dark-800 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isLoading || !topic}
            className={`w-full py-3 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all ${
              isLoading || !topic
              ? 'bg-dark-800 text-slate-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white shadow-lg shadow-brand-900/50'
            }`}
          >
            {isLoading ? (
              <RotateCw className="animate-spin" />
            ) : (
              <><Sparkles size={18} /> <span>Generate Content</span></>
            )}
          </button>
        </div>
      </div>

      {/* Editor / Output */}
      <div className="lg:col-span-2 flex flex-col h-full bg-dark-900 rounded-xl border border-dark-800 overflow-hidden relative">
        <div className="p-4 border-b border-dark-800 flex justify-between items-center bg-dark-900/50 backdrop-blur-sm">
           <div className="flex items-center space-x-2 text-slate-400">
              <FileText size={18} />
              <span className="text-sm font-medium">Editor Draft</span>
           </div>
           {generatedContent && (
             <button 
               onClick={handleCopy}
               className="flex items-center space-x-2 text-xs font-medium bg-dark-800 hover:bg-dark-700 px-3 py-1.5 rounded-md text-slate-300 transition-colors"
             >
               {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
               <span>{copied ? 'Copied!' : 'Copy to Clipboard'}</span>
             </button>
           )}
        </div>
        
        <div className="flex-1 relative">
           {generatedContent ? (
             <textarea 
               value={generatedContent}
               onChange={(e) => setGeneratedContent(e.target.value)}
               className="w-full h-full bg-transparent p-6 text-slate-200 resize-none outline-none font-mono text-sm leading-relaxed"
             />
           ) : (
             <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600">
                <Sparkles size={48} className="mb-4 opacity-20" />
                <p>AI generated content will appear here.</p>
             </div>
           )}
        </div>

        {/* SEO Score Mock */}
        {generatedContent && (
          <div className="p-2 bg-dark-950 border-t border-dark-800 flex justify-between items-center text-xs px-4">
             <div className="flex items-center space-x-4">
               <span className="text-slate-400">Words: <span className="text-slate-200">{generatedContent.split(' ').length}</span></span>
               <span className="text-slate-400">Reading Time: <span className="text-slate-200">~{Math.ceil(generatedContent.split(' ').length / 200)} min</span></span>
             </div>
             <div className="flex items-center space-x-2">
               <span className="text-slate-400">SEO Score:</span>
               <div className="w-20 bg-dark-800 rounded-full h-1.5">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{width: '85%'}}></div>
               </div>
               <span className="text-emerald-500 font-bold">85/100</span>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};
