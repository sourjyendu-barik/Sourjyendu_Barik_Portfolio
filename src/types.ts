export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;

  tags: string[];
  features: string[];

  imageUrl: string;
  liveVideo: string;
  expVideo: string;

  demoUrl: string;
  frontendRepo: string;
  backendRepo: string;

  featured: boolean;
}
export interface TechItem {
  name: string;
  category: "frontend" | "backend" | "tool" | "other";
  icon?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin?: string;
}

export interface MessageSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}
