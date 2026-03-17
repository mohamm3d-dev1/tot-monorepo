import { SEOInfo } from './SEOInfo';

export type OutlineItem = {
  id: string;
  seoObjectType: string;
  seoInfos?: Array<SEOInfo>;
  name: string;
  hasVirtualParent: boolean;
};
