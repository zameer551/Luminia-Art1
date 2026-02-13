
export enum PortfolioCategory {
  ALL = 'All',
  EDITING = 'Editing',
  ART = 'Art',
  DESIGN = '3D Design'
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  imageUrl: string;
  height: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
