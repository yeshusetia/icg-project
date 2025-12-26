export type ImageSide = 'left' | 'right';

export interface HomeCardConfig {
  title: string;
  details: string;
  imageUrl: string;
  imageSide: ImageSide;
}

export const HOME_CONFIG: HomeCardConfig[] = [
  {
    title: 'Strategy',
    details:
      'Investors Club Global’s strategy involves targeting properties that offer a strong balance of current cash flow and future appreciation. We seek to increase cash flow and maximize returns by improving physical conditions of the assets, improving management, and deploying cost saving mechanisms. We are currently focusing on the Houston and surround markets with plans to expand into other major markets nationally in the near term.As sponsors, we provide all of the startup capital for every transaction and significant amounts of capital for acquisitions. Investors Club Global is committed to investing in every deal we sponsor to ensure our profitability is aligned with our investors.',
    imageUrl: 'images/home/stratergy.jpg',
    imageSide: 'left',
  },
  {
    title: 'Your Sponsor',
    details:
      'As the sponsor, we structure all of our deals to align the interest of our investor group with ourselves. We invest in all of our ventures and bear the majority of the risk. We provide all of the startup capital for every transaction and a significant investment capital. We consider risk and reward on every deal, and our success is your success.',
    imageUrl: 'images/home/sponsor.jpg',
    imageSide: 'right',
  },
  {
    title: 'Your Partner',
    details:
      'We are seasoned and sophisticated professionals and bring expertise and dedication to every transaction. As your partner, we remain active in the management of every investment and we are committed to being responsible stewards of our investors\' capital.',
    imageUrl: 'images/home/partners.jpg',
    imageSide: 'left',
  },
  {
    title: 'Your Investments',
    details:
      'Our investors gain access to direct investments in apartment communities. Investing in multi-family properties provides predictability in income and expense operations. This property class also provides lower vacancy risk than many other property types and sustain lower re-tenanting costs. Apartment investments typically realize better liquidity than other property types.',
    imageUrl: 'images/home/investments.jpg',
    imageSide: 'right',
  },
];