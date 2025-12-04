
export type View = 'dashboard' | 'content' | 'email' | 'ads' | 'keywords' | 'competitors' | 'seo' | 'social' | 'learning';

export interface Organization {
  id: string;
  name: string;
  website: string;
  industry: string;
}

export const Tone = {
  PROFESSIONAL: 'Professional',
  CASUAL: 'Casual',
  STORYTELLING: 'Storytelling',
  URGENT: 'High-Converting / Urgent',
  EDUCATIONAL: 'Educational'
} as const;

export type Tone = typeof Tone[keyof typeof Tone];

export const ContentType = {
  BLOG: 'Blog Post',
  AD_COPY: 'Ad Copy',
  EMAIL: 'Email Newsletter',
  LANDING_PAGE: 'Landing Page Section'
} as const;

export type ContentType = typeof ContentType[keyof typeof ContentType];


export interface KeywordData {
  keyword: string;
  searchVolume: number;
  difficulty: number;
  cpc: number;
  competition: string;
}

export interface SeoAuditResult {
  score: number;
  issues: string[];
  goodPoints: string[];
  metaDescription: string;
  titleTag: string;
}

export interface SocialPost {
  id: string;
  platform: 'twitter' | 'linkedin' | 'instagram' | 'facebook';
  content: string;
  date: string;
  status: 'scheduled' | 'published' | 'draft';
}

export interface LearningItem {
  id: string;
  title: string;
  category: 'SEO' | 'Content' | 'Social';
  difficulty: 'Beginner' | 'Advanced';
  content: string;
}
