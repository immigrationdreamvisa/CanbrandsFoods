export type PageId =
  | 'home'
  | 'about'
  | 'contract-manufacturing'
  | 'product-development'
  | 'turnkey-solutions'
  | 'capabilities'
  | 'specialty-diets'
  | 'quality'
  | 'contact'
  | 'careers'
  | 'verify-offer';

export interface ProductCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  capabilities: string[];
  formats: string[];
  specialtyAttributes: string[];
  colorAccent: string;
  iconType: 'bread' | 'tortilla' | 'pie' | 'blends' | 'crouton' | 'pizza' | 'sweet';
}

export interface SpecialtyDiet {
  id: string;
  name: string;
  badge: string;
  headline: string;
  description: string;
  standardsNote: string;
  targetApplications: string[];
  manufacturingFocus: string;
}

export interface QualityCertification {
  id: string;
  title: string;
  issuer: string;
  category: string;
  description: string;
  protocolHighlights: string[];
  status: string;
}

export interface ContactFormData {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  productCategory: string;
  projectStage: string;
  message: string;
}
