export type THeroOption = 'option1' | 'option2';

export interface IHeroProps1 {
  mobileBgImage: string;
  desktopBgImage: string;
  title: string;
  description?: string;
  cta?: string;
  href?: string;
  sessionStatus?: boolean;
  socialLinks: Array<{
    url: string;
    icon: string;
  }>;
}

export interface IHeroProps2 {
  bgImage: string;
  title: string;
  images: Array<string>;
  socialLinks: Array<{
    icon: string;
    url: string;
  }>;
}

export type THeroProps = { option: 'option1'; content: IHeroProps1 } | { option: 'option2'; content: IHeroProps2 };
