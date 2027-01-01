export type Technology = {
  name: string;
  class: string;
  icon: any;
};

export type NavItem = {
  title: string;
  label: string;
  url: string;
  target: string;
  rel?: string;
};

export type Experience = {
  date: string;
  title: string;
  company: string;
  imageCompany?: string;
  summary: string;
  highlights: string[];
  link?: string;
  tags: Technology[];
};

export type Project = {
  title: string;
  company: string;
  problem: string;
  role: string;
  outcome: string;
  image?: string;
  imageAlt?: string;
  github?: string;
  link?: string;
  tags: Technology[];
};

export type Service = {
  title: string;
  problem: string;
  deliverable: string;
  tags: Technology[];
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type EducationItem = {
  title: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  year: string;
};
