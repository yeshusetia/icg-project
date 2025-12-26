export interface NavItemConfig {
  label: string;
  path: string;
  exact: boolean;
  applicable: boolean;
}

export const navConfig: NavItemConfig[] = [
  { label: 'Home', path: '/', exact: true, applicable: true },
  { label: 'Portfolio', path: '/portfolio', exact: false, applicable: true },
  { label: 'About', path: '/about', exact: false, applicable: true },
  { label: 'News', path: '/news', exact: false, applicable: false },
  { label: 'Community', path: '/community', exact: false, applicable: false },
  { label: 'Contact', path: '/contact', exact: false, applicable: true },
];