
import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  
  Zap, 
  BarChart, 
  Globe, 
  CheckCircle, 
  ArrowRight, 
  PenTool, 

  ChevronDown,
  Layout,
  Cpu,
  Share2,
  Target,

} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface LandingPageProps {
  onGetStarted: () => void;
}

const Marquee = ({ children }: { children: React.ReactNode }) => (
  <div className="relative flex overflow-x-hidden group">
    <div className="animate-marquee whitespace-nowrap flex gap-12 text-slate-500 font-bold text-xl uppercase tracking-widest items-center">
      {children}
      {children}
    </div>
    <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex gap-12 text-slate-500 font-bold text-xl uppercase tracking-widest items-center">
      {children}
      {children}
    </div>
  </div>
);

const FaqItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border-b border-white/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left hover:text-brand-400 transition-colors"
      >
        <span className="text-lg font-medium text-slate-200">{question}</span>
        <ChevronDown className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
        <p className="text-slate-400 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const mainRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      const tl = gsap.timeline();
      
      tl.from(".hero-element", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out"
      });

      // Bento Grid Animation
      // We use .from() so the elements are visible by default if JS fails, 
      // but animate in if JS works.
      gsap.from(".bento-card", {
        scrollTrigger: {
          trigger: ".bento-section",
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
      });

      // Pricing Cards
      gsap.from(".pricing-card", {
        scrollTrigger: {
          trigger: ".pricing-section",
          start: "top 75%",
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
      });

    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-dark-950 font-sans text-slate-100 overflow-x-hidden selection:bg-brand-500 selection:text-white">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-600/10 rounded-full blur-[120px] animate-blob"></div>
        <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[120px] animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 transition-all duration-300 bg-dark-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center space-x-2 group cursor-pointer">
            <div className="bg-gradient-to-tr from-brand-500 to-purple-500 p-2 rounded-lg group-hover:scale-110 transition-transform">
              <Zap className="text-white" size={20} fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight">MarketGenius</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-white hover:scale-105 transition-all">Features</a>
            <a href="#how-it-works" className="hover:text-white hover:scale-105 transition-all">How it Works</a>
            <a href="#pricing" className="hover:text-white hover:scale-105 transition-all">Pricing</a>
          </div>

          <button 
            onClick={onGetStarted}
            className="hidden md:flex items-center px-6 py-2.5 bg-white text-dark-950 rounded-full text-sm font-bold hover:bg-slate-200 transition-colors shadow-lg shadow-white/5"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 lg:pt-52 lg:pb-32 px-6 z-10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="hero-element inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 hover:bg-white/10 transition-colors cursor-default">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            <span className="text-brand-200 text-xs font-bold uppercase tracking-wider">v2.0 Now Available</span>
          </div>
          
          <h1 className="hero-element text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">Marketing</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-purple-400 to-brand-400 bg-300% animate-gradient">Reimagined by AI</span>
          </h1>
          
          <p className="hero-element text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop guessing. Start dominating. The all-in-one platform that creates content, audits SEO, and automates growth using next-gen Gemini AI.
          </p>

          <div className="hero-element flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl transition-all shadow-[0_0_40px_-10px_rgba(14,165,233,0.5)] hover:shadow-[0_0_60px_-15px_rgba(14,165,233,0.6)] flex items-center justify-center group"
            >
              Start Free Trial 
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-dark-800/50 hover:bg-dark-800 border border-white/10 text-white font-medium rounded-xl transition-all backdrop-blur-sm flex items-center justify-center">
              <span className="mr-2 text-slate-400">Powered by</span>
              <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-red-400">Gemini 2.5</span>
            </button>
          </div>
        </div>
      </section>

      {/* Marquee Social Proof */}
      <div className="py-12 border-y border-white/5 bg-black/20 backdrop-blur-sm overflow-hidden z-10 relative">
        <Marquee>
          <span className="mx-8">Acme Corp</span>
          <span className="mx-8">GlobalTech</span>
          <span className="mx-8">Nebula Systems</span>
          <span className="mx-8">FoxRun</span>
          <span className="mx-8">CircleAI</span>
          <span className="mx-8">Vertex Dynamic</span>
          <span className="mx-8">HyperGrowth</span>
          <span className="mx-8">Starlight Ventures</span>
        </Marquee>
      </div>

      {/* Features Bento Grid */}
      <section id="features" className="bento-section py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Everything you need.<br /><span className="text-slate-500">Nothing you don't.</span></h2>
          </div>

          {/* Standard Grid Layout - More Robust */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px]">
            
            {/* Card 1: Content Studio (Large) */}
            <div className="bento-card md:col-span-2 md:row-span-2 bg-dark-900 border border-white/10 rounded-3xl p-8 relative overflow-hidden group hover:border-brand-500/50 transition-colors">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-[80px] -mr-16 -mt-16 pointer-events-none"></div>
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="bg-brand-500/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <PenTool className="text-brand-400" size={24} />
                </div>
                
                {/* Visual Mockup */}
                <div className="flex-1 my-4 bg-dark-950/50 rounded-xl border border-white/5 p-4 transform group-hover:scale-[1.02] transition-transform duration-500">
                  <div className="flex space-x-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                    <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                  </div>
                  <div className="space-y-2">
                     <div className="h-2 w-3/4 bg-slate-800 rounded"></div>
                     <div className="h-2 w-full bg-slate-800 rounded"></div>
                     <div className="h-2 w-5/6 bg-slate-800 rounded"></div>
                     <div className="h-2 w-1/2 bg-brand-500/30 rounded mt-4"></div>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">AI Content Studio</h3>
                  <p className="text-slate-400">Generate blogs, emails, and ads that read like a human wrote them.</p>
                </div>
              </div>
            </div>

            {/* Card 2: SEO Score (Tall) */}
            <div className="bento-card md:col-span-1 md:row-span-2 bg-dark-900 border border-white/10 rounded-3xl p-8 relative overflow-hidden group hover:border-emerald-500/50 transition-colors flex flex-col items-center text-center">
               <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-emerald-900/20 to-transparent pointer-events-none"></div>
               
               <div className="flex-1 flex items-center justify-center">
                 <div className="relative w-40 h-40">
                   <svg className="w-full h-full -rotate-90">
                     <circle cx="80" cy="80" r="70" stroke="#1e293b" strokeWidth="8" fill="transparent" />
                     <circle cx="80" cy="80" r="70" stroke="#10b981" strokeWidth="8" fill="transparent" strokeDasharray="440" strokeDashoffset="44" />
                   </svg>
                   <div className="absolute inset-0 flex flex-col items-center justify-center">
                     <span className="text-5xl font-bold text-white">98</span>
                     <span className="text-xs text-emerald-500 uppercase font-bold mt-1">Health Score</span>
                   </div>
                 </div>
               </div>

               <div className="mt-6">
                 <h3 className="text-xl font-bold text-white mb-2">Technical SEO</h3>
                 <p className="text-slate-400 text-sm">Deep audits that find broken links and speed issues instantly.</p>
               </div>
            </div>

            {/* Card 3: Analytics (Regular) */}
            <div className="bento-card md:col-span-1 bg-dark-900 border border-white/10 rounded-3xl p-6 relative overflow-hidden group hover:border-purple-500/50 transition-colors">
               <div className="absolute top-4 right-4 bg-purple-500/20 p-2 rounded-lg text-purple-400">
                  <BarChart size={20} />
               </div>
               <div className="mt-12">
                 <div className="flex items-end space-x-1 h-16 mb-4">
                    <div className="w-1/5 bg-purple-900 h-[40%] rounded-t group-hover:bg-purple-500 transition-colors"></div>
                    <div className="w-1/5 bg-purple-800 h-[60%] rounded-t group-hover:bg-purple-400 transition-colors"></div>
                    <div className="w-1/5 bg-purple-700 h-[80%] rounded-t group-hover:bg-purple-300 transition-colors"></div>
                    <div className="w-1/5 bg-purple-900 h-[50%] rounded-t group-hover:bg-purple-500 transition-colors"></div>
                    <div className="w-1/5 bg-purple-800 h-[70%] rounded-t group-hover:bg-purple-400 transition-colors"></div>
                 </div>
                 <h3 className="text-lg font-bold text-white">Analytics</h3>
                 <p className="text-slate-400 text-sm">Real-time data.</p>
               </div>
            </div>

            {/* Card 4: Keywords (Regular) */}
            <div className="bento-card md:col-span-1 bg-dark-900 border border-white/10 rounded-3xl p-6 relative overflow-hidden group hover:border-orange-500/50 transition-colors">
               <div className="absolute top-4 right-4 bg-orange-500/20 p-2 rounded-lg text-orange-400">
                  <Target size={20} />
               </div>
               <div className="mt-12">
                 <div className="flex gap-2 mb-4 flex-wrap">
                    <span className="bg-dark-950 border border-white/10 px-2 py-1 rounded text-xs text-slate-400">seo tools</span>
                    <span className="bg-orange-500/20 border border-orange-500/30 px-2 py-1 rounded text-xs text-orange-400">growth</span>
                    <span className="bg-dark-950 border border-white/10 px-2 py-1 rounded text-xs text-slate-400">marketing</span>
                 </div>
                 <h3 className="text-lg font-bold text-white">Keywords</h3>
                 <p className="text-slate-400 text-sm">Find hidden gems.</p>
               </div>
            </div>

            {/* Card 5: Competitor (Wide) */}
            <div className="bento-card md:col-span-2 bg-dark-900 border border-white/10 rounded-3xl p-6 relative overflow-hidden group hover:border-blue-500/50 transition-colors flex items-center justify-between">
               <div className="max-w-[60%]">
                 <div className="bg-blue-500/20 w-10 h-10 rounded-lg flex items-center justify-center mb-3">
                    <Cpu className="text-blue-400" size={20} />
                 </div>
                 <h3 className="text-xl font-bold text-white mb-1">Competitor Analysis</h3>
                 <p className="text-slate-400 text-sm">Spy on their strategy.</p>
               </div>
               <div className="flex-1 flex justify-end">
                  <div className="space-y-2 text-right opacity-50 group-hover:opacity-100 transition-opacity">
                     <div className="flex items-center justify-end space-x-2 text-xs text-slate-300">
                        <span>Them</span>
                        <div className="w-16 h-1 bg-slate-700 rounded-full"></div>
                     </div>
                     <div className="flex items-center justify-end space-x-2 text-xs text-blue-400 font-bold">
                        <span>You</span>
                        <div className="w-24 h-1 bg-blue-500 rounded-full"></div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Card 6: Social (Wide) */}
            <div className="bento-card md:col-span-2 bg-dark-900 border border-white/10 rounded-3xl p-6 relative overflow-hidden group hover:border-pink-500/50 transition-colors flex items-center">
               <div className="flex-1">
                 <div className="bg-pink-500/20 w-10 h-10 rounded-lg flex items-center justify-center mb-3">
                    <Share2 className="text-pink-400" size={20} />
                 </div>
                 <h3 className="text-xl font-bold text-white mb-1">Social Viral</h3>
                 <p className="text-slate-400 text-sm">Auto-generate captions & posts.</p>
               </div>
               <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 border-2 border-dark-900 flex items-center justify-center text-white text-xs font-bold">in</div>
                  <div className="w-10 h-10 rounded-full bg-sky-500 border-2 border-dark-900 flex items-center justify-center text-white text-xs font-bold">tw</div>
                  <div className="w-10 h-10 rounded-full bg-pink-600 border-2 border-dark-900 flex items-center justify-center text-white text-xs font-bold">ig</div>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section py-32 px-6 relative z-10 bg-black/20">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
               <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple, transparent pricing</h2>
               <p className="text-slate-400 text-lg">No hidden fees. Cancel anytime.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
               {/* Starter */}
               <div className="pricing-card bg-dark-900/40 border border-white/10 rounded-2xl p-8 flex flex-col">
                  <h3 className="text-xl font-bold text-slate-300 mb-2">Starter</h3>
                  <div className="text-4xl font-bold mb-6">$29<span className="text-lg text-slate-500 font-normal">/mo</span></div>
                  <ul className="space-y-4 mb-8 flex-1">
                     <li className="flex items-center text-sm text-slate-300"><CheckCircle size={16} className="text-brand-500 mr-2" /> 5,000 AI Words</li>
                     <li className="flex items-center text-sm text-slate-300"><CheckCircle size={16} className="text-brand-500 mr-2" /> Basic SEO Audit</li>
                     <li className="flex items-center text-sm text-slate-300"><CheckCircle size={16} className="text-brand-500 mr-2" /> 5 Competitor Analyses</li>
                  </ul>
                  <button onClick={onGetStarted} className="w-full py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-colors font-medium">Get Started</button>
               </div>

               {/* Pro */}
               <div className="pricing-card bg-gradient-to-b from-brand-900/20 to-dark-900 border border-brand-500/30 rounded-2xl p-8 flex flex-col relative transform scale-105 shadow-2xl shadow-brand-900/20">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Most Popular</div>
                  <h3 className="text-xl font-bold text-white mb-2">Professional</h3>
                  <div className="text-4xl font-bold mb-6">$79<span className="text-lg text-slate-500 font-normal">/mo</span></div>
                  <ul className="space-y-4 mb-8 flex-1">
                     <li className="flex items-center text-sm text-white"><CheckCircle size={16} className="text-brand-400 mr-2" /> Unlimited AI Words</li>
                     <li className="flex items-center text-sm text-white"><CheckCircle size={16} className="text-brand-400 mr-2" /> Advanced Technical SEO</li>
                     <li className="flex items-center text-sm text-white"><CheckCircle size={16} className="text-brand-400 mr-2" /> 50 Competitor Analyses</li>
                     <li className="flex items-center text-sm text-white"><CheckCircle size={16} className="text-brand-400 mr-2" /> Priority Support</li>
                  </ul>
                  <button onClick={onGetStarted} className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-500 transition-colors font-bold shadow-lg shadow-brand-500/25">Start Free Trial</button>
               </div>

               {/* Agency */}
               <div className="pricing-card bg-dark-900/40 border border-white/10 rounded-2xl p-8 flex flex-col">
                  <h3 className="text-xl font-bold text-slate-300 mb-2">Agency</h3>
                  <div className="text-4xl font-bold mb-6">$199<span className="text-lg text-slate-500 font-normal">/mo</span></div>
                  <ul className="space-y-4 mb-8 flex-1">
                     <li className="flex items-center text-sm text-slate-300"><CheckCircle size={16} className="text-brand-500 mr-2" /> Everything in Pro</li>
                     <li className="flex items-center text-sm text-slate-300"><CheckCircle size={16} className="text-brand-500 mr-2" /> 20 Team Seats</li>
                     <li className="flex items-center text-sm text-slate-300"><CheckCircle size={16} className="text-brand-500 mr-2" /> White-label Reports</li>
                     <li className="flex items-center text-sm text-slate-300"><CheckCircle size={16} className="text-brand-500 mr-2" /> API Access</li>
                  </ul>
                  <button onClick={onGetStarted} className="w-full py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-colors font-medium">Contact Sales</button>
               </div>
            </div>
         </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 z-10 relative">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-400">Everything you need to know about the product and billing.</p>
          </div>
          
          <div className="space-y-2">
            <FaqItem 
              question="Is there a free trial?" 
              answer="Yes, we offer a 14-day free trial with full access to all Pro features. No credit card required to start." 
            />
            <FaqItem 
              question="How does the AI content generation work?" 
              answer="We use Google's latest Gemini 2.5 models trained on high-converting marketing copy. You simply provide a topic and tone, and we generate SEO-optimized content in seconds." 
            />
             <FaqItem 
              question="Can I change plans anytime?" 
              answer="Absolutely. You can upgrade, downgrade, or cancel your subscription at any time from your dashboard settings." 
            />
             <FaqItem 
              question="Do you offer API access?" 
              answer="Yes, API access is available on our Agency plan for teams looking to integrate MarketGenius into their own custom workflows." 
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-900/20 z-0"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10 bg-dark-900/50 backdrop-blur-xl border border-white/10 p-12 rounded-3xl">
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to 10x your organic traffic?</h2>
          <p className="text-xl text-slate-300 mb-8">Join the waitlist today and get 50% off your first 3 months.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button onClick={onGetStarted} className="px-8 py-4 bg-white text-dark-950 rounded-xl font-bold text-lg hover:bg-slate-200 transition-colors">
               Get Started Now
             </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-950 border-t border-white/5 pt-16 pb-8 px-6 text-sm relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
             <div className="flex items-center space-x-2 mb-4">
                <Zap size={20} className="text-brand-500" fill="currentColor" />
                <span className="font-bold text-lg">MarketGenius</span>
             </div>
             <p className="text-slate-500">The last marketing tool you'll ever need. Built for the future of SEO.</p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-brand-400">Features</a></li>
              <li><a href="#" className="hover:text-brand-400">Pricing</a></li>
              <li><a href="#" className="hover:text-brand-400">API</a></li>
              <li><a href="#" className="hover:text-brand-400">Integration</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-brand-400">About</a></li>
              <li><a href="#" className="hover:text-brand-400">Blog</a></li>
              <li><a href="#" className="hover:text-brand-400">Careers</a></li>
              <li><a href="#" className="hover:text-brand-400">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-brand-400">Privacy</a></li>
              <li><a href="#" className="hover:text-brand-400">Terms</a></li>
              <li><a href="#" className="hover:text-brand-400">Security</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-600">
          <p>&copy; 2024 MarketGenius Inc.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
             <Layout size={16} />
             <Cpu size={16} />
             <Globe size={16} />
          </div>
        </div>
      </footer>
    </div>
  );
};
