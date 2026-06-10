export type PageId =
  | "home"
  | "about"
  | "services"
  | "furmatch-ai"
  | "gallery"
  | "testimonials"
  | "booking"
  | "contact";

export interface NavigationItem {
  id: PageId;
  label: string;
  path: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  duration: string;
  priceTRY: string;
  priceEUR: string;
  petType: "dogs" | "cats" | "both";
  benefits: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "dogs" | "cats" | "salon";
  beforeImage: string;
  afterImage: string;
  caption: string;
}

export interface TestimonialItem {
  id: string;
  petName: string;
  ownerName: string;
  petBreed: string;
  review: string;
  rating: number;
  image: string;
}

export interface FurMatchRequest {
  petName: string;
  petType: string;
  breed: string;
  age: string;
  furType: string;
  furCondition: string;
  personality: string;
  groomingFrequency: string;
}

export interface FurMatchResult {
  packageName: string;
  packagePrice: string;
  treatmentSummary: string;
  recommendedServices: string[];
  careRoutine: string;
  productSuggestions: string[];
  hygieneRecommendations: string;
  schedule: string;
}

export interface BookingSubmission {
  ownerName: string;
  phoneNumber: string;
  email: string;
  petName: string;
  petType: "dog" | "cat";
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
}
