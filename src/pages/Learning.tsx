import React, { useState, useRef, useEffect } from 'react';
import { chatWithMentor } from '../services/geminiService';
import { MessageCircle, Send, PlayCircle, Book, Award } from 'lucide-react';

export const Learning: React.FC = () => {
  const [messages, setMessages] = useState<{role: 'user'|'model', text: string}[]>([
    { role: 'model', text: 'Hi! I am your SEO Mentor. Ask me anything about rankings, content strategy, or technical SEO.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
        // Format history for API
        const history = messages.map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
        }));

        const response = await chatWithMentor(history, userMsg);
        setMessages(prev => [...prev, { role: 'model', text: response || "I couldn't answer that right now." }]);
    } catch (err) {
        setMessages(prev => [...prev, { role: 'model', text: "Connection error. Please check your API Key." }]);
    }
    setIsTyping(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-140px)]">
      {/* Learning Feed */}
      <div className="lg:col-span-2 space-y-6 overflow-y-auto pr-2">
        <h2 className="text-2xl font-bold">Daily Bites</h2>
        
        <div className="bg-gradient-to-r from-brand-900 to-indigo-900 rounded-xl p-6 border border-brand-500/30 flex items-center justify-between">
           <div>
              <h3 className="text-xl font-bold text-white mb-2">Today's Challenge: Meta Optimization</h3>
              <p className="text-brand-100 mb-4 text-sm">Update the meta descriptions for your top 3 pages to include power words.</p>
              <button className="bg-white text-brand-900 px-4 py-2 rounded-lg font-bold text-sm hover:bg-brand-50">Start Challenge</button>
           </div>
           <Award size={64} className="text-brand-300 opacity-50 hidden sm:block" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {[1, 2, 3, 4].map((i) => (
             <div key={i} className="bg-dark-900 border border-dark-800 rounded-xl p-4 hover:border-brand-500/50 transition-colors group cursor-pointer">
                <div className="aspect-video bg-dark-950 rounded-lg mb-4 flex items-center justify-center relative">
                   <PlayCircle size={48} className="text-slate-600 group-hover:text-brand-500 transition-colors" />
                </div>
                <div className="flex items-center space-x-2 text-xs text-brand-400 font-bold mb-1 uppercase tracking-wider">
                   <Book size={12} />
                   <span>Tutorial</span>
                </div>
                <h4 className="font-bold text-lg mb-1 group-hover:text-brand-400">Mastering Semantic Search</h4>
                <p className="text-sm text-slate-400">Learn how Google understands context beyond keywords.</p>
             </div>
           ))}
        </div>
      </div>

      {/* Chat Bot */}
      <div className="lg:col-span-1 bg-dark-900 border border-dark-800 rounded-xl flex flex-col overflow-hidden shadow-2xl">
         <div className="p-4 border-b border-dark-800 bg-dark-950">
            <h3 className="font-bold flex items-center">
               <MessageCircle className="mr-2 text-brand-500" size={18} />
               SEO Assistant
            </h3>
         </div>
         
         <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-dark-900">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                 <div className={`max-w-[85%] rounded-2xl p-3 text-sm ${
                   m.role === 'user' 
                   ? 'bg-brand-600 text-white rounded-tr-none' 
                   : 'bg-dark-800 text-slate-200 rounded-tl-none border border-dark-700'
                 }`}>
                   {m.text}
                 </div>
              </div>
            ))}
            {isTyping && (
               <div className="flex justify-start">
                 <div className="bg-dark-800 p-3 rounded-2xl rounded-tl-none border border-dark-700">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-200"></div>
                    </div>
                 </div>
               </div>
            )}
            <div ref={messagesEndRef} />
         </div>

         <form onSubmit={handleSend} className="p-4 bg-dark-950 border-t border-dark-800 flex gap-2">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about SEO..."
              className="flex-1 bg-dark-900 border border-dark-800 rounded-lg px-4 text-sm text-white focus:outline-none focus:border-brand-500"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2 bg-brand-600 text-white rounded-lg hover:bg-brand-500 disabled:opacity-50"
            >
              <Send size={18} />
            </button>
         </form>
      </div>
    </div>
  );
};
