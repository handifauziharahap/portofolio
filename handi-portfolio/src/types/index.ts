export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  period: string;
  badge: string;
  summaryEn: string;
  summaryId: string;
  challenges: string[];
  solutions: string[];
  impact: { label: string; value: string }[];
  tools: string[];
  image: string;
  accent: string;
}

export interface SkillItem {
  name: string;
  subtitle: string;
  category: string;
  icon: string;
  color: string;
}

export interface ProcessStep {
  num: string;
  step: string;
  title: string;
  desc: string;
  descId: string;
  icon: string;
  color: string;
}

export interface TimelineItem {
  period: string;
  role: string;
  company: string;
  desc: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  notes: string;
}
