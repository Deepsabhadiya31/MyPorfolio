export interface AvailabilityStatus {
  isAvailable: boolean;
  label: string;
}

export interface SocialLinks {
  email?: string;
  github?: string;
  linkedin?: string;
  resumeUrl?: string;
}

export interface PortfolioProfile {
  name: string;
  callsign: string;
  role: string;
  headline: string;
  bio: string;
  avatarUrl: string;
  location?: string;
  coordinates?: string;
  availability: AvailabilityStatus;
  socials: SocialLinks;
}

export interface SkillItem {
  name: string;
  category: 'frontend' | 'backend' | 'languages' | 'tools';
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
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
