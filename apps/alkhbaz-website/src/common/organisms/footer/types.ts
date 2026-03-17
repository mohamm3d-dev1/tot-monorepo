import { GetComponentProps } from '@/helpers';
import { FooterCategories } from './FooterCategories';

export interface FooterProps {
  data: {
    firstSection: {
      logo: string;
      desc: string;
      contacts: {
        label: string;
        logo: string;
        url: string;
      }[];
      socialMedia: {
        label: string;
        logo: string;
        url: string;
      }[];
    };
    termsAndConditions: {
      links: {
        label: string;
        url: string;
      }[];
    };
    navSections: {
      title: string;
      links: {
        label: string;
        url: string;
      }[];
    };
    lastSection: {
      title: string;
      links: {
        label: string;
        url: string;
      }[];
    };
  };
  locale: string;
  footerCategoriesProps?: Omit<Partial<GetComponentProps<typeof FooterCategories>>, 'locale'>;
}
