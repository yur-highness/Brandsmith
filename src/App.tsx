
import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { ContentStudio } from './pages/ContentStudio';
import { KeywordResearch } from './pages/KeywordResearch';
import { SeoAudit } from './pages/SeoAudit';
import { SocialMedia } from './pages/SocialMedia';
import { Learning } from './pages/Learning';
import { EmailMarketing } from './pages/EmailMarketing';
import { AdCreator } from './pages/AdCreator';
import { CompetitorAnalysis } from './pages/CompetitorAnalysis';
import { LandingPage } from './pages/LandingPage';
import type{ View, Organization } from './types';

function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [currentView, setView] = useState<View>('dashboard');
  
  // Organization State
  const [organizations, setOrganizations] = useState<Organization[]>([
    { id: '1', name: 'TechFlow Solutions', website: 'https://techflow.example.com', industry: 'SaaS' },
    { id: '2', name: 'GreenEarth Organics', website: 'https://greenearth.example.com', industry: 'E-commerce' }
  ]);
  const [selectedOrgId, setSelectedOrgId] = useState<string>('1');

  const currentOrg = organizations.find(o => o.id === selectedOrgId) || organizations[0];

  const handleAddOrg = (newOrg: Organization) => {
    setOrganizations([...organizations, newOrg]);
    setSelectedOrgId(newOrg.id);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': 
        return <Dashboard currentOrg={currentOrg} />;
      case 'content': 
        return <ContentStudio />;
      case 'email':
        return <EmailMarketing org={currentOrg} />;
      case 'ads':
        return <AdCreator org={currentOrg} />;
      case 'keywords': 
        return <KeywordResearch />;
      case 'competitors':
        return <CompetitorAnalysis org={currentOrg} />;
      case 'seo': 
        return <SeoAudit defaultUrl={currentOrg.website} />;
      case 'social': 
        return <SocialMedia />;
      case 'learning': 
        return <Learning />;
      default: 
        return <Dashboard currentOrg={currentOrg} />;
    }
  };

  if (showLanding) {
    return <LandingPage onGetStarted={() => setShowLanding(false)} />;
  }

  return (
    <Layout 
      currentView={currentView} 
      setView={setView}
      organizations={organizations}
      currentOrg={currentOrg}
      onSwitchOrg={setSelectedOrgId}
      onAddOrg={handleAddOrg}
    >
      {renderView()}
    </Layout>
  );
}

export default App;
