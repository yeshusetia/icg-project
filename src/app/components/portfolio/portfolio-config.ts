export interface PortfolioCardConfig {
  title: string;
  details: string;
  imageSide: 'left' | 'right';
  images: string[];
}

export const PORTFOLIO_CONFIG: PortfolioCardConfig[] = [
  {
    title: 'Homeland Global Park',
    details:
      'Largest Upcoming Global Hub on Airport Road.',
    imageSide: 'left',
    images: ['images/portfolio/home-land-global.jpeg','images/portfolio/home-land-global.jpeg'],
  },
 
];
