export type TabKey =
  | 'research'
  | 'projects'
  | 'experience'
  | 'credentials'
  | 'about'
  | 'contact';

export interface SiteConfig {
  site: {
    baseUrl: string;
  };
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
  homeOrder?: number | null;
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

export interface BeyondAcademicItem {
  title: string;
  description: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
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
  academicFocusSummary: string;
  email: string;
  github: string;
  linkedin: string;
  googleScholar?: string | null;
  orcid?: string | null;
  resumePath: string;
  resumeAvailable: boolean;
  photoUrl?: string | null;
  currentlyExploring: CurrentlyExploringItem[];
  skillGroups: SkillGroup[];
  beyondAcademics: BeyondAcademicItem[];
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
  doi?: string | null;
  status: PublicationStatus;
  abstract: string;
  pdfUrl?: string | null;
  officialUrl?: string | null;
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
  supervisorOrCollaborators?: string | null;
}

export interface ResearchData {
  interests: ResearchInterest[];
  publications: Publication[];
  experiences: ResearchExperience[];
  futureResearchDirection: string;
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
  architectureDiagram?: string | null;
  technologyStack: string[];
  individualContribution: string;
  implementation: string;
  resultsAndLimitations: string;
  links: {
    github?: string | null;
    liveDemo?: string | null;
    documentation?: string | null;
    relatedResearch?: string | null;
  };
}

export interface Project extends VisibilityFlags {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  techTags: string[];
  timeframe: string;
  thumbnailUrl?: string | null;
  githubUrl?: string | null;
  liveDemoUrl?: string | null;
  statusNote?: string | null;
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
  endDate?: string | null;
  current: boolean;
  statusNote?: string | null;
  courseCode?: string | null;
  courseTitle?: string | null;
  term?: string | null;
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
  credentialId?: string | null;
  verificationUrl?: string | null;
  imageUrl?: string | null;
  pdfUrl?: string | null;
  description: string;
  isTemplate?: boolean;
}

export interface PageMeta {
  title: string;
  description: string;
}

export interface PageHeaderCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export interface PagesContent {
  common: {
    resumeViewLabel: string;
    resumeComingSoonLabel: string;
    resumeUnavailableHint: string;
    portraitPlaceholderLabel: string;
    portraitPlaceholderHint: string;
  };
  footer: {
    builtWith: string;
  };
  home: {
    meta: PageMeta;
    primaryCtaLabels: {
      projects: string;
      research: string;
      about: string;
    };
    researchInterests: {
      eyebrow: string;
      title: string;
      description: string;
      actionLabel: string;
    };
    featuredProjects: {
      eyebrow: string;
      title: string;
      description: string;
      actionLabel: string;
    };
    researchSnapshot: {
      eyebrow: string;
      title: string;
      emptySummary: string;
      verifiedCountSuffix: string;
      actionLabel: string;
    };
    experienceSnapshot: {
      eyebrow: string;
      title: string;
      actionLabel: string;
    };
    currentlyExploring: {
      eyebrow: string;
      title: string;
      description: string;
    };
    contactCta: {
      title: string;
      description: string;
      emailLabel: string;
      linkedinLabel: string;
      githubLabel: string;
    };
  };
  research: {
    meta: PageMeta;
    header: PageHeaderCopy;
    interestsSection: {
      eyebrow: string;
      title: string;
      description: string;
    };
    publicationsSection: {
      eyebrow: string;
      title: string;
      emptyNote: string;
    };
    experienceSection: {
      eyebrow: string;
      title: string;
    };
    futureSection: {
      eyebrow: string;
      title: string;
    };
  };
  projects: {
    meta: PageMeta;
    header: PageHeaderCopy;
    categories: Array<'All' | ProjectCategory>;
    emptyPrefix: string;
  };
  projectDetails: {
    backLabel: string;
    notFoundMeta: PageMeta;
    sectionTitles: {
      overview: string;
      problemStatement: string;
      motivation: string;
      solution: string;
      architecture: string;
      technologyStack: string;
      individualContribution: string;
      implementation: string;
      resultsAndLimitations: string;
      links: string;
    };
  };
  experience: {
    meta: PageMeta;
    header: PageHeaderCopy;
    types: Array<'All' | ExperienceType>;
    emptyPrefix: string;
  };
  credentials: {
    meta: PageMeta;
    header: PageHeaderCopy;
    categories: Array<'All' | CredentialCategory>;
    emptyNote: string;
    previewShowLabel: string;
    previewHideLabel: string;
    sortNewestLabel: string;
    sortOldestLabel: string;
    emptyCategoryPrefix: string;
    modalTemplateNotice: string;
  };
  about: {
    meta: PageMeta;
    header: PageHeaderCopy;
    educationSection: {
      eyebrow: string;
      title: string;
    };
    skillsSection: {
      eyebrow: string;
      title: string;
      description: string;
    };
    beyondAcademicsSection: {
      eyebrow: string;
      title: string;
    };
    resumeSection: {
      title: string;
      description: string;
    };
  };
  contact: {
    meta: PageMeta;
    header: PageHeaderCopy;
    labels: {
      email: string;
      github: string;
      linkedin: string;
      googleScholar: string;
      orcid: string;
      googleScholarText: string;
      orcidText: string;
    };
  };
  notFound: {
    meta: PageMeta;
    eyebrow: string;
    title: string;
    description: string;
    homeButtonLabel: string;
    projectsButtonLabel: string;
  };
}
