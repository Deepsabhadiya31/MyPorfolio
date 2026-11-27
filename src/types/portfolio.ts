export interface AvailabilityStatus {
  isAvailable: boolean;
  label: string;
}

export interface SocialLinks {
  email: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  resumeUrl?: string;
}

export interface AboutDetails {
  degree: string;
  institution: string;
  academicYear: string;
  location: string;
  graduationYear?: string;
  focusAreas: string[];
  careerObjectives: string;
  bioParagraph: string;
}

export interface PortfolioProfile {
  name: string;
  callsign: string;
  role: string;
  headline: string;
  bio: string;
  aboutDetails: AboutDetails;
  avatarUrl: string;
  location?: string;
  coordinates?: string;
  availability: AvailabilityStatus;
  socials: SocialLinks;
}

export interface SkillItem {
  name: string;
  category: 'languages' | 'automation' | 'tools' | 'other' | string;
  evidenceUrl?: string;
  evidenceLabel?: string;
  description?: string;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface SAIContribution {
  taskId: string;
  taskIndex: string;
  title: string;
  prNumber: number;
  prUrl: string;
  repository: string;
  state: 'open' | 'closed' | 'merged';
  modifications: string[];
  technicalRationale: string;
  verificationChecks: {
    testCommand?: string;
    testResult: string;
    buildResult: string;
    lintResult: string;
  };
  highlight?: boolean;
}

export interface HackathonMetadata {
  eventName: string;
  badgeLabel: string;
  collaboration: string;
  poweredBy?: string;
  description: string;
}

export interface GroupedTechStack {
  frontend?: string[];
  uiState?: string[];
  backend?: string[];
  database?: string[];
  auth?: string[];
  apiValidation?: string[];
  deployment?: string[];
  pdfEngine?: string[];
  persistence?: string[];
  automation?: string[];
  messaging?: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  tagline: string;
  category: 'FEATURED MISSION' | 'AI / LLM EXPLORATION' | 'FULL-STACK PLATFORM' | 'SECURITY INTELLIGENCE' | 'CIVIC TECH' | 'N8N AUTOMATION';
  isFeatured: boolean;
  shortDescription: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  technologies: string[];
  individualContribution: string;
  githubUrl?: string;
  docsUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
  hackathonContext?: HackathonMetadata;
  groupedTechStack?: GroupedTechStack;
  userJourney?: string[];
  limitations?: string[];
}

export interface OpenSourceProject {
  id: string;
  name: string;
  tagline: string;
  isBiggestContribution?: boolean;
  repositoryUrl: string;
  demoUrl?: string;
  overview: string;
  myContributionSummary: string;
  technologies: string[];
  prs?: {
    prNumber?: number;
    taskId?: string;
    title: string;
    url: string;
    status: 'Merged' | 'Open' | 'Verified';
    technicalChanges: string;
  }[];
  keyHighlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  expectedGraduation: string;
  location: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  verificationUrl: string;
  verificationLabel: string;
  description: string;
  category: 'open-source' | 'competition' | 'certification' | 'academic';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  contributions?: string[];
  technologies?: string[];
  type?: 'employment' | 'project' | 'hackathon' | 'education';
}
