import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Users, Eye, MousePointer, TrendingUp, Globe, Building2 } from 'lucide-react';
import {type Organization } from '../types';

interface DashboardProps {
  currentOrg: Organization;
}

// Helper to generate deterministic pseudo-random numbers based on string seed
const getPseudoRandom = (seed: string) => {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  const x = Math.sin(hash) * 10000;
  return x - Math.floor(x);
};

export const Dashboard: React.FC<DashboardProps> = ({ currentOrg }) => {
  
  // Generate mock data based on Org ID so it changes when switching orgs
  const { trafficData, keywordData, stats } = useMemo(() => {
    const seed = currentOrg.id;
    const rand = getPseudoRandom(seed);
    const baseTraffic = 1000 + Math.floor(rand * 5000);
    
    const trafficData = [
      { name: 'Mon', uv: baseTraffic, pv: baseTraffic * 1.5 },
      { name: 'Tue', uv: baseTraffic + (rand * 500), pv: baseTraffic * 1.2 },
      { name: 'Wed', uv: baseTraffic - (rand * 200), pv: baseTraffic * 1.8 },
      { name: 'Thu', uv: baseTraffic + (rand * 800), pv: baseTraffic * 1.4 },
      { name: 'Fri', uv: baseTraffic + (rand * 1000), pv: baseTraffic * 2.1 },
      { name: 'Sat', uv: baseTraffic + (rand * 400), pv: baseTraffic * 1.6 },
      { name: 'Sun', uv: baseTraffic + (rand * 600), pv: baseTraffic * 1.9 },
    ];

    const keywordData = [
      { name: currentOrg.industry + ' tools', rank: Math.floor(rand * 10) + 1 },
      { name: 'best ' + currentOrg.industry + ' services', rank: Math.floor(rand * 20) + 1 },
      { name: 'buy ' + currentOrg.industry, rank: Math.floor(rand * 15) + 1 },
      { name: currentOrg.name.toLowerCase() + ' reviews', rank: 1 },
    ];

    const stats = {
      visitors: (baseTraffic * 30).toLocaleString(),
      impressions: (baseTraffic * 150).toLocaleString(),
      ctr: (1 + (rand * 4)).toFixed(1) + '%',
      growth: Math.floor(rand * 100)
    };

    return { trafficData, keywordData, stats };
  }, [currentOrg]);

  const StatCard = ({ title, value, change, isPositive, icon: Icon }: any) => (
    <div className="bg-dark-900 border border-dark-800 p-6 rounded-xl">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-slate-400 text-sm font-medium">{title}</p>
          <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
        </div>
        <div className={`p-2 rounded-lg ${isPositive ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
          <Icon size={20} />
        </div>
      </div>
      <div className="flex items-center text-sm">
        {isPositive ? <ArrowUpRight size={16} className="text-emerald-500 mr-1" /> : <ArrowDownRight size={16} className="text-red-500 mr-1" />}
        <span className={isPositive ? 'text-emerald-500' : 'text-red-500'}>{change}%</span>
        <span className="text-slate-500 ml-2">vs last month</span>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
        <div>
          <div className="flex items-center space-x-2 mb-1">
             <Building2 size={16} className="text-brand-500" />
             <span className="text-xs uppercase tracking-wider text-brand-500 font-bold">{currentOrg.industry}</span>
          </div>
          <h2 className="text-3xl font-bold">{currentOrg.name} Overview</h2>
          <div className="flex items-center text-slate-400 space-x-2 mt-1">
             <Globe size={14} />
             <a href={currentOrg.website} target="_blank" rel="noreferrer" className="hover:text-brand-400 transition-colors text-sm">
               {currentOrg.website}
             </a>
          </div>
        </div>
        <button className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Visitors" value={stats.visitors} change="12.5" isPositive={true} icon={Users} />
        <StatCard title="Impressions" value={stats.impressions} change="8.2" isPositive={true} icon={Eye} />
        <StatCard title="Avg. CTR" value={stats.ctr} change="1.4" isPositive={false} icon={MousePointer} />
        <StatCard title="Keyword Growth" value={`+${stats.growth}`} change="23" isPositive={true} icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-96">
        <div className="lg:col-span-2 bg-dark-900 border border-dark-800 p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-4">Traffic Overview</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trafficData}>
              <defs>
                <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Area type="monotone" dataKey="uv" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorUv)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-dark-900 border border-dark-800 p-6 rounded-xl">
           <h3 className="text-lg font-semibold mb-4">Top Keywords Ranking</h3>
           <ResponsiveContainer width="100%" height="100%">
            <BarChart data={keywordData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={100} stroke="#94a3b8" style={{fontSize: '12px'}} />
              <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
              <Bar dataKey="rank" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
           </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};