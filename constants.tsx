
import { PortfolioCategory, PortfolioItem, Testimonial } from './types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: '1', title: 'Cinematic Landscape', category: PortfolioCategory.EDITING, imageUrl: 'https://picsum.photos/800/600?random=1', height: 'h-64' },
  { id: '2', title: 'Abstract Geometry', category: PortfolioCategory.ART, imageUrl: 'https://picsum.photos/800/1000?random=2', height: 'h-96' },
  { id: '3', title: 'Future Cityscape', category: PortfolioCategory.DESIGN, imageUrl: 'https://picsum.photos/800/800?random=3', height: 'h-80' },
  { id: '4', title: 'Neon Portrait', category: PortfolioCategory.ART, imageUrl: 'https://picsum.photos/800/1100?random=4', height: 'h-[450px]' },
  { id: '5', title: 'Music Video Edit', category: PortfolioCategory.EDITING, imageUrl: 'https://picsum.photos/800/700?random=5', height: 'h-72' },
  { id: '6', title: 'Cyberpunk Room', category: PortfolioCategory.DESIGN, imageUrl: 'https://picsum.photos/800/900?random=6', height: 'h-80' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Creative Director',
    content: 'The editing quality provided by Lumina is unmatched. They brought our brand vision to life with incredible precision.',
    avatar: 'https://picsum.photos/100/100?random=11'
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Independent Filmmaker',
    content: 'I was looking for something unique for my digital art, and the results were beyond my expectations. Truly world-class.',
    avatar: 'https://picsum.photos/100/100?random=12'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Product Manager',
    content: 'Their 3D design capabilities helped us visualize our project perfectly before launch. Professional and fast.',
    avatar: 'https://picsum.photos/100/100?random=13'
  }
];
