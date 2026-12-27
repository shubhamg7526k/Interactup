export type RouteId =
  | 'home'
  | 'booth'
  | 'matchmaker'
  | 'streak'
  | 'immersion'
  | 'gallery'
  | 'impact'
  | 'committee'
  | 'startup'
  | 'nutrients'
  | 'announcements';

export type AudienceRole = 'students' | 'professionals' | 'colleges';

export interface Competition {
  id: string;
  title: string;
  status: 'Active Competition' | 'Live Workshop' | 'Ongoing Challenge';
  category: 'Flagship' | 'Debate & Speaking' | 'Finance & Case' | 'Wellness';
  prize?: string;
  summary: string;
  format: string;
  deadlineLabel: string;
  ctaLabel: string;
  url: string;
  featured?: boolean;
}

export interface LiveProjectTrack {
  id: string;
  title: string;
  shortTitle: string;
  tag: 'Past Live Project' | 'Pan-India Track';
  iconName: 'eye' | 'building' | 'package' | 'barChart' | 'megaphone' | 'handshake';
  summary: string;
  highlights: string[];
  cities: string[];
  outcome: string;
}

export type InitiativeCategory = 'all' | 'soft-skills' | 'careers' | 'execution' | 'wellness';

export interface Initiative {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<InitiativeCategory, 'all'>;
  categoryLabel: string;
  accessLabel: string;
  description: string;
  highlights: string[];
  iconName:
    | 'users'
    | 'briefcase'
    | 'mic'
    | 'brain'
    | 'layers'
    | 'sparkles'
    | 'theater'
    | 'linkedin'
    | 'compass'
    | 'rocket'
    | 'heart'
    | 'globe'
    | 'handHeart';
  ctaLabel: string;
  ctaUrl?: string;
  targetRoute?: RouteId;
}

export interface CollegeBenefit {
  id: string;
  title: string;
  tag: string;
  description: string;
  iconName: 'trophy' | 'flask' | 'layers' | 'briefcase' | 'globe' | 'plane' | 'sparkles';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  accent: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Leader Talks' | 'Debates & Battles' | 'Reels & Clips' | 'Workshops & Meetups';
  date: string;
  location: string;
  summary: string;
  duration?: string;
  attendees?: string;
  // Add optional image path so every gallery card renders real artwork
  image?: string;
  gradient: string;
}

export interface CommitteeMember {
  name: string;
  role: string;
  tenure: string;
  focus: string;
  initials: string;
  color: string;
}

export interface AnnouncementItem {
  id: string;
  date: string;
  tag: 'Live Batch' | 'Meetup' | 'Milestone' | 'Competition';
  title: string;
  body: string;
  ctaLabel?: string;
  ctaUrl?: string;
  targetRoute?: RouteId;
}
