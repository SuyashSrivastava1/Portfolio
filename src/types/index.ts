export type TabKey =
  | 'research'
  | 'projects'
  | 'experience'
  | 'credentials'
  | 'about'
  | 'contact';

export interface SiteConfig {
  tabs: Record<TabKey, boolean>;
  homeSections: {
    showIntroduction: boolean;
    showResearchInterests: boolean;
    showFeaturedProjects: boolean;
    showResearchSnapshot: boolean;
    showExperienceSnapshot: boolean;
    showCurrentlyExploring: boolean;
    showContactCta: boolean;
  };
  features: {
    showProfilePhoto: boolean;
    showResumeButton: boolean;
    showCgpa: boolean;
  };
}

export interface VisibilityFlags {
  visible: boolean;
  featuredOnHome: boolean;
  homeOrder?: number;
}

export interface NavItem {
  label: string;
  path: string;
  tabKey?: TabKey;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CurrentlyExploringItem {
  topic: string;
  note: string;
}

export interface ProfileData {
  name: string;
  introLabel: string;
  affiliation: string;
  degree: string;
  location: string;
  cgpa: string;
  tagline: string;
  supportingSentence: string;
  heroDescription: string;
  introductionTitle: string;
  introductionParagraphs: string[];
  email: string;
  github: string;
  linkedin: string;
  googleScholar?: string;
  orcid?: string;
  resumePath: string;
  resumeAvailable: boolean;
  photoUrl?: string;
  currentlyExploring: CurrentlyExploringItem[];
  skillGroups: SkillGroup[];
}

export interface ResearchInterest extends VisibilityFlags {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export type PublicationStatus =
  | 'Published'
  | 'Accepted'
  | 'Under Review'
  | 'In Preparation';

export interface Publication extends VisibilityFlags {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  doi?: string;
  status: PublicationStatus;
  abstract: string;
  pdfUrl?: string;
  officialUrl?: string;
}

export interface ResearchExperience extends VisibilityFlags {
  id: string;
  topic: string;
  problemInvestigated: string;
  motivation: string;
  methodology: string;
  tools: string[];
  individualContribution: string;
  currentStatus: string;
  supervisorOrCollaborators?: string;
}

export type ProjectCategory =
  | 'Software Development'
  | 'Web Development'
  | 'Embedded Systems'
  | 'Research'
  | 'Academic Projects';

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  motivation: string;
  solution: string;
  architecture: string;
  architectureDiagram?: string;
  technologyStack: string[];
  individualContribution: string;
  implementation: string;
  resultsAndLimitations: string;
  links: {
    github?: string;
    liveDemo?: string;
    documentation?: string;
    relatedResearch?: string;
  };
}

export interface Project extends VisibilityFlags {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  techTags: string[];
  timeframe: string;
  thumbnailUrl?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  statusNote?: string;
  caseStudy: ProjectCaseStudy;
}

export type ExperienceType = 'Internship' | 'Teaching' | 'Leadership' | 'Other';

export interface ExperienceItem extends VisibilityFlags {
  id: string;
  type: ExperienceType;
  role: string;
  organization: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  statusNote?: string;
  courseCode?: string;
  courseTitle?: string;
  term?: string;
  summary: string;
  responsibilities: string[];
  technologies?: string[];
}

export type CredentialCategory =
  | 'Programming'
  | 'Computer Science'
  | 'AI and Data Science'
  | 'Embedded Systems'
  | 'Research'
  | 'Entrepreneurship and Business'
  | 'Workshops and Training'
  | 'Other';

export type CredentialType =
  | 'Professional Certification'
  | 'Online Course'
  | 'University Course'
  | 'Workshop'
  | 'Training Programme'
  | 'Participation Certificate';

export interface CredentialItem extends VisibilityFlags {
  id: string;
  title: string;
  issuer: string;
  category: CredentialCategory;
  type: CredentialType;
  completionDate: string;
  sortDate: string; // ISO YYYY-MM
  credentialId?: string;
  verificationUrl?: string;
  imageUrl?: string;
  pdfUrl?: string;
  description: string;
  isTemplate?: boolean;
}
