import { DirectorProfile, Project, ReelChapter } from '../types';

export const directorProfile: DirectorProfile = {
  name: 'Blessing Ay',
  fullName: 'Ayodele Blessing Olamiposi',
  title: 'Creative Director',
  tagline: 'Ideas. Direction. Execution.',
  introduction: 'Creative direction, emerging technology, visual storytelling, and ideas brought to life.',
  profession: 'Self-employed Creative Director & Entrepreneur',
  location: 'Lagos, Nigeria',
  coordinates: '06°27′N 03°24′E',
  timezone: 'WAT (UTC+1)',
};

export const reelChapters: ReelChapter[] = [
  {
    id: 'chap-01',
    title: 'Brand Universes & Global Identities',
    timestamp: '00:00',
    duration: 38,
    discipline: 'Creative Direction / Brand Strategy',
    description: 'Sculpting unmistakable identities that bridge heritage and forward-looking contemporary aesthetics.',
  },
  {
    id: 'chap-02',
    title: 'Emerging Technology & Spatial Experiences',
    timestamp: '00:38',
    duration: 42,
    discipline: 'Creative Tech / Generative Systems',
    description: 'Interweaving computational design, interactive kinetic installations, and digital environments.',
  },
  {
    id: 'chap-03',
    title: 'Visual Storytelling & Narrative Film',
    timestamp: '01:20',
    duration: 45,
    discipline: 'Film & Editorial Direction',
    description: 'Directing high-contrast visual narratives, motion language, and high-impact commercial campaigns.',
  },
  {
    id: 'chap-04',
    title: 'Tactile Execution & Editorial Systems',
    timestamp: '02:05',
    duration: 35,
    discipline: 'Art Direction / Print & Object',
    description: 'From conceptual ideation in Lagos to tangible execution across physical and digital mediums.',
  },
];

export const curatedWorks: Project[] = [
  {
    id: 'work-01',
    title: 'KINETIC HERITAGE',
    category: 'Spatial & Visual Direction',
    year: '2026',
    role: 'Lead Creative Director',
    summary: 'A visual exploration celebrating contemporary African modernism through generative architecture and striking typography.',
    accentColor: '#E5A910',
    tags: ['Creative Direction', 'Spatial', 'Motion'],
  },
  {
    id: 'work-02',
    title: 'SYNAPSE PROTOCOL',
    category: 'Emerging Tech & Digital System',
    year: '2025',
    role: 'Creative & Experience Direction',
    summary: 'Directing the sensory and aesthetic interface for next-generation decentralized creative ecosystems.',
    accentColor: '#111111',
    tags: ['Interface Direction', 'Interactive', 'Strategy'],
  },
  {
    id: 'work-03',
    title: 'LAGOS NOIR // NOCTURNE',
    category: 'Film Direction & Editorial',
    year: '2025',
    role: 'Director & Visual Stylist',
    summary: 'High-contrast cinematic short and print publication documenting the raw pulse of West African creative nightlife.',
    accentColor: '#E5A910',
    tags: ['Cinematography', 'Editorial', 'Print'],
  },
  {
    id: 'work-04',
    title: 'MONOLITH IDENTITY LAB',
    category: 'Brand Architecture',
    year: '2024',
    role: 'Founder & Direction',
    summary: 'A holistic identity and visual language system built on radical negative space and intentional golden ratios.',
    accentColor: '#1A1A1A',
    tags: ['Identity', 'Typography', 'System'],
  },
];

export const coreDisciplines = [
  {
    number: '01',
    name: 'Creative Direction',
    detail: 'Overseeing holistic artistic visions from nascent concept to final execution, ensuring cohesive aesthetic discipline.',
  },
  {
    number: '02',
    name: 'Visual Storytelling',
    detail: 'Translating complex narratives into striking, emotionally resonant visual languages and editorial formats.',
  },
  {
    number: '03',
    name: 'Emerging Technology',
    detail: 'Harnessing generative computing, interactive digital canvases, and cutting-edge craft to push creative boundaries.',
  },
  {
    number: '04',
    name: 'Execution & Venture',
    detail: 'Entrepreneurial delivery with uncompromising attention to production quality, typography, and cultural resonance.',
  },
];
