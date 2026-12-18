export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  accentColor?: string;
  tags: string[];
}

export interface ReelChapter {
  id: string;
  title: string;
  timestamp: string;
  duration: number; // in seconds
  description: string;
  discipline: string;
}

export interface DirectorProfile {
  name: string;
  fullName: string;
  title: string;
  tagline: string;
  introduction: string;
  profession: string;
  location: string;
  coordinates: string;
  timezone: string;
}
