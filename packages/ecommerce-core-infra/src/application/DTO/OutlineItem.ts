import { ISEOInfoDTO } from './SEOInfo';

export interface IOutlineItemDTO {
  id: string;
  seoObjectType: string;
  seoInfos?: Array<ISEOInfoDTO>;
  name: string;
  hasVirtualParent: boolean;
}
