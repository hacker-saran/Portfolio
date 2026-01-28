export interface Experience {
    company: string;
    position: string;
    duration: string;
    description: string[];
    technologies: string[];
}

export interface Project {
    name: string;
    description: string;
    technologies: string[];
    github: string;
    live?: string;
    image: string;
}

export interface Education {
    institution: string;
    degree: string;
    duration: string;
    gpa: string;
}

export interface Skills {
    languages: string[];
    frameworks: string[];
    aiML: string[];
    databases: string[];
    tools: string[];
}

export interface PersonalInfo {
    name: string;
    title: string;
    location: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    image: string;
}

export interface HeroSection {
    tagline: string;
    description: string;
    cta: string;
}

export interface AboutSection {
    bio: string;
    skillsSummary: string[];
}

export interface Certification {
    name: string;
    description: string;
    link?: string;
}

export interface Achievement {
    title: string;
    description: string;
}

export interface PortfolioData {
    personal: PersonalInfo;
    hero: HeroSection;
    about: AboutSection;
    experience: Experience[];
    education: Education[];
    projects: Project[];
    skills: Skills;
    certifications: Certification[];
    achievements: Achievement[];
}

