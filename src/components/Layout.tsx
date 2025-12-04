
import React, { useState } from 'react';
import type{ View, Organization } from '../types';
import { 
  LayoutDashboard, 
  PenTool, 
  Search, 
  BarChart, 
  Share2, 
  BookOpen, 
  Menu,
  X,
  Zap,
  ChevronDown,
  Plus,
  Building2,
  Check,
  Mail,
  Megaphone,
  Swords
} from 'lucide-react';

interface LayoutProps {
  currentView: View;
  setView: (view: View) => void;
  children: React.ReactNode;
  organizations: Organization[];
  currentOrg: Organization;
  onSwitchOrg: (id: string) => void;
  onAddOrg: (org: Organization) => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  currentView, 
  setView, 
  children,
  organizations,
  currentOrg,
  onSwitchOrg,
  onAddOrg
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isOrgMenuOpen, setIsOrgMenuOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Org Form State
  const [newOrgName, setNewOrgName] = useState('');
  const [newOrgSite, setNewOrgSite] = useState('');
  const [newOrgInd, setNewOrgInd] = useState('');

  const handleCreateOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if(newOrgName && newOrgSite) {
      onAddOrg({
        id: Date.now().toString(),
        name: newOrgName,
        website: newOrgSite,
        industry: newOrgInd || 'General'
      });
      setNewOrgName('');
      setNewOrgSite('');
      setNewOrgInd('');
      setIsAddModalOpen(false);
      setIsOrgMenuOpen(false);
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: View; icon: any; label: string }) => (
    <button
      onClick={() => {
        setView(view);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center w-full px-4 py-3 mb-1 rounded-lg transition-colors ${
        currentView === view
          ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/50'
          : 'text-slate-400 hover:bg-dark-800 hover:text-slate-200'
      }`}
    >
      <Icon size={20} className="mr-3" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-dark-950 text-slate-100 font-sans selection:bg-brand-500 selection:text-white relative">
      
      {/* Create Org Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-dark-950/80 backdrop-blur-sm p-4">
          <div className="bg-dark-900 border border-dark-800 rounded-xl p-6 w-full max-w-md shadow-2xl animate-fade-in-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white flex items-center">
                <Building2 className="mr-2 text-brand-500" size={24} />
                Create Organization
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-500 hover:text-white">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleCreateOrg} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Organization Name</label>
                <input 
                  required
                  type="text" 
                  value={newOrgName}
                  onChange={e => setNewOrgName(e.target.value)}
                  placeholder="e.g. Acme Corp"
                  className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Website URL</label>
                <input 
                  required
                  type="url" 
                  value={newOrgSite}
                  onChange={e => setNewOrgSite(e.target.value)}
                  placeholder="https://example.com"
                  className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
               <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Industry</label>
                <input 
                  type="text" 
                  value={newOrgInd}
                  onChange={e => setNewOrgInd(e.target.value)}
                  placeholder="e.g. SaaS, Retail"
                  className="w-full bg-dark-950 border border-dark-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
              <div className="pt-2">
                <button type="submit" className="w-full bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 rounded-lg transition-colors">
                  Create Organization
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 border-r border-dark-800 bg-dark-900">
        
        {/* Organization Switcher */}
        <div className="p-4 border-b border-dark-800 relative">
          <button 
            onClick={() => setIsOrgMenuOpen(!isOrgMenuOpen)}
            className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-dark-800 transition-colors group"
          >
            <div className="flex items-center space-x-3 overflow-hidden">
               <div className="w-8 h-8 rounded bg-brand-600 flex items-center justify-center shrink-0 font-bold text-white">
                 {currentOrg.name.charAt(0)}
               </div>
               <div className="text-left overflow-hidden">
                 <h2 className="font-bold text-sm truncate text-slate-200 group-hover:text-white">{currentOrg.name}</h2>
                 <p className="text-xs text-slate-500 truncate">Free Plan</p>
               </div>
            </div>
            <ChevronDown size={16} className={`text-slate-500 transition-transform ${isOrgMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Org Dropdown */}
          {isOrgMenuOpen && (
            <div className="absolute top-full left-4 right-4 mt-2 bg-dark-950 border border-dark-700 rounded-xl shadow-2xl z-20 overflow-hidden ring-1 ring-black/5">
               <div className="max-h-60 overflow-y-auto p-1">
                 {organizations.map(org => (
                   <button
                     key={org.id}
                     onClick={() => {
                       onSwitchOrg(org.id);
                       setIsOrgMenuOpen(false);
                     }}
                     className="w-full flex items-center justify-between px-3 py-2 text-sm rounded-lg hover:bg-dark-800 text-slate-300 hover:text-white"
                   >
                     <span className="truncate">{org.name}</span>
                     {currentOrg.id === org.id && <Check size={14} className="text-brand-500" />}
                   </button>
                 ))}
               </div>
               <div className="border-t border-dark-800 p-1">
                 <button 
                   onClick={() => setIsAddModalOpen(true)}
                   className="w-full flex items-center px-3 py-2 text-sm text-brand-400 hover:bg-dark-800 rounded-lg"
                 >
                   <Plus size={14} className="mr-2" />
                   Create Organization
                 </button>
               </div>
            </div>
          )}
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
          <NavItem view="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem view="content" icon={PenTool} label="Content Studio" />
          <NavItem view="email" icon={Mail} label="Email Marketing" />
          <NavItem view="ads" icon={Megaphone} label="Ad Campaigns" />
          <NavItem view="keywords" icon={Search} label="Keyword Research" />
          <NavItem view="competitors" icon={Swords} label="Competitor Analysis" />
          <NavItem view="seo" icon={BarChart} label="SEO Audit" />
          <NavItem view="social" icon={Share2} label="Social Suite" />
          <NavItem view="learning" icon={BookOpen} label="Learning Hub" />
        </nav>

        <div className="p-4 border-t border-dark-800">
          <div className="bg-dark-800 rounded-lg p-4">
            <p className="text-xs text-slate-400 mb-2">Credits Remaining</p>
            <div className="w-full bg-dark-950 rounded-full h-2 mb-2">
              <div className="bg-brand-500 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
            <p className="text-xs font-mono text-right text-brand-400">750 / 1000</p>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full z-50 bg-dark-900 border-b border-dark-800 flex items-center justify-between p-4">
        <div className="flex items-center space-x-2">
           <Zap size={20} className="text-brand-500" fill="currentColor" />
           <span className="font-bold">{currentOrg.name}</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-dark-950 pt-20 px-4">
           <div className="mb-6 p-4 bg-dark-900 rounded-xl border border-dark-800">
              <p className="text-xs text-slate-500 uppercase font-bold mb-2">Switch Organization</p>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {organizations.map(org => (
                  <button 
                    key={org.id} 
                    onClick={() => {
                        onSwitchOrg(org.id);
                        setIsMobileMenuOpen(false);
                    }}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium border ${currentOrg.id === org.id ? 'bg-brand-600 border-brand-500 text-white' : 'bg-dark-950 border-dark-700 text-slate-400'}`}
                  >
                    {org.name}
                  </button>
                ))}
                <button 
                  onClick={() => setIsAddModalOpen(true)}
                  className="whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium border border-dashed border-slate-600 text-slate-400"
                >
                  + New
                </button>
              </div>
           </div>
           <nav className="space-y-2 overflow-y-auto max-h-[60vh]">
            <NavItem view="dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavItem view="content" icon={PenTool} label="Content Studio" />
            <NavItem view="email" icon={Mail} label="Email Marketing" />
            <NavItem view="ads" icon={Megaphone} label="Ad Campaigns" />
            <NavItem view="keywords" icon={Search} label="Keyword Research" />
            <NavItem view="competitors" icon={Swords} label="Competitor Analysis" />
            <NavItem view="seo" icon={BarChart} label="SEO Audit" />
            <NavItem view="social" icon={Share2} label="Social Suite" />
            <NavItem view="learning" icon={BookOpen} label="Learning Hub" />
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pt-16 md:pt-0 scroll-smooth">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
            {children}
        </div>
      </main>
    </div>
  );
};
