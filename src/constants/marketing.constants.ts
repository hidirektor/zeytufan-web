import marketingData from "@demo-data/marketing.json";

export interface UniversityPartner {
  name: string;
  short: string;
  logoUrl: string;
}

export interface RoleSolutionCard {
  role: string;
  badge: string;
  title: string;
  imageUrl: string;
  items: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  initials: string;
  avatarUrl: string;
}

export const UNIVERSITY_PARTNERS: UniversityPartner[] =
  marketingData.universityPartners;
export const ROLE_SOLUTION_CARDS: RoleSolutionCard[] =
  marketingData.roleSolutionCards;
export const TESTIMONIALS: TestimonialItem[] = marketingData.testimonials;
