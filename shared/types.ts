export interface Skill {
  id: number;
  name: string;
  category: "Mobile" | "Backend" | "Tools";
}

export interface Project {
  id: number;
  title: string;
  description: string;
  date?: string;
  link?: string;
  imageUrl?: string;
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  duration: string;
  location?: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company?: string;
  content: string;
  avatarUrl?: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

