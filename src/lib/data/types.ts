export interface Project {
  id?: string;
  name: string;
  slug?: string;
  category?: string | null;
  description?: string | null;
  live_link?: string | null;
  github?: string | null;
  link?: string | null;
  thumbnail?: string[] | null;
  tags?: string[] | null;
  featured?: boolean | null;
  priority?: number | null;
  created_at?: string;
  updated_at?: string | null;
}

export interface Post {
  id?: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  keywords?: string | null;
  created_at?: string;
  updated_at?: string | null;
}

export type TimelineIcon =
  | "Globe" | "Github" | "Rocket" | "Award" | "MapPin"
  | "Calendar" | "ShoppingCart" | "Server" | "Cpu" | "Star";

export const TIMELINE_ICONS: TimelineIcon[] = [
  "Globe", "Github", "Rocket", "Award", "MapPin", "Calendar", "ShoppingCart", "Server", "Cpu", "Star",
];

export interface Timeline {
  id?: string;
  title: string;
  heading: string;
  description?: string | null;
  icon?: TimelineIcon | null;
  sort_date: string;
  created_at?: string;
  updated_at?: string | null;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  mobile?: string | null;
  message: string;
  created_at: string;
}
