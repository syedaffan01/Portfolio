export type Theme = 'dark' | 'light';
export type Locale = 'en' | 'ar';

export type SkillProficiencyTier =
  | 'practical'
  | 'foundational'
  | 'learning';

export type SkillCategoryId =
  | 'cybersecurity'
  | 'software'
  | 'ai'
  | 'cloud';

export interface SkillItem {
  name: string;
  tier: SkillProficiencyTier;
  context: {
    en: string;
    ar: string;
  };
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: {
    en: string;
    ar: string;
  };
  subtitle: {
    en: string;
    ar: string;
  };
  skills: SkillItem[];
}

export type ProjectCategory = 'all' | 'cybersecurity' | 'ai' | 'software';
export type ProjectStatus = 'completed' | 'in-progress';

export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  status: ProjectStatus;
  featured?: boolean;
  title: {
    en: string;
    ar: string;
  };
  subtitle: {
    en: string;
    ar: string;
  };
  overview: {
    en: string;
    ar: string;
  };
  problemStatement: {
    en: string;
    ar: string;
  };
  implementation: {
    en: string;
    ar: string;
  };
  keyFeatures: {
    en: string[];
    ar: string[];
  };
  stack: string[];
  architectureNodes: ArchitectureNode[];
  visualType: 'chd-ai' | 'iam-pam' | 'siem-lab' | 'movie-app' | 'food-app' | 'cafe-web';
  visualLabel: {
    en: string;
    ar: string;
  };
  githubUrl?: string;
  repoNote: {
    en: string;
    ar: string;
  };
}

export interface ResearchStage {
  id: string;
  stepNumber: string;
  title: {
    en: string;
    ar: string;
  };
  shortLabel: {
    en: string;
    ar: string;
  };
  summary: {
    en: string;
    ar: string;
  };
  details: {
    en: string[];
    ar: string[];
  };
  tools: string[];
}
