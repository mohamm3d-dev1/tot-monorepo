import { IPropertyDTO } from './Property';

export interface IDynamicContentDTO {
  id: string;
  name: string;
  description: string;
  priority: number;
  contentType?: string;
  dynamicProperties: Array<IPropertyDTO>;
}

export interface IDynamicContentConnectionDTO {
  totalCount: number;
  items: Array<IDynamicContentDTO>;
}
