export type AdOption = 'option1' | 'option2';

export interface IAdProps1 {
  title: string;
  features: Array<string>;
  imgSrc: string;
  cta1: string;
  cta2: string;
  href1: string;
  href2: string;
}

export interface IAdProps2 {
  bgImage: string;
  title: string;
  images: Array<string>;
  socialLinks: Array<{
    icon: string;
    url: string;
  }>;
}

export type TAdProps = { option: 'option1'; content: IAdProps1 } | { option: 'option2'; content: IAdProps2 };
