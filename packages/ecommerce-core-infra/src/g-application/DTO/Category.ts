import { ISeoInfoDTO } from './SeoInfo';
import { IPropertyDTO } from './Property';
import { BreadcrumbDTO } from './Breadcrumb';

interface ICategoryDescriptionType {
  content: string;
  /** Description type. */
  descriptionType: string;
  /** Description ID. */
  id: string;
  /** Description language code. */
  languageCode: string;
}
interface IImageType {
  /** Culture name */
  cultureName?: string;
  /** Image group */
  group?: string;
  /** Image ID */
  id?: string;
  /** Image name */
  name?: string;
  /** Image relative URL */
  relativeUrl?: string;
  /** Sort order */
  sortOrder?: number;
  /** Image URL */
  url?: string;
}

interface IOutlineItemType {
  id: string;
  name?: string;
  /** SEO info */
  seoInfos?: Array<ISeoInfoDTO>;
  seoObjectType?: string;
}
interface IOutlineType {
  /** Outline items */
  items?: Array<IOutlineItemType>;
}
export interface ICategoryDTO {
  breadcrumbs?: Array<BreadcrumbDTO>;
  childCategories?: Array<ICategoryDTO>;
  /** SKU of category. */
  code: string;
  description?: ICategoryDescriptionType;
  descriptions?: Array<ICategoryDescriptionType>;
  /** Have a parent */
  hasParent?: boolean;
  /** Id of category. */
  id: string;
  /** Images */
  images?: Array<IImageType>;
  /** The category image. */
  imgSrc?: string;
  /** Level in hierarchy */
  level?: number;
  /** Name of category. */
  name: string;
  /** All parent categories ids relative to the requested catalog and concatenated with \ . E.g. (1/21/344) */
  outline?: string;
  /** Outlines */
  outlines?: Array<IOutlineType>;
  parent?: ICategoryDTO;
  /** Category path in to the requested catalog  (all parent categories names concatenated. E.g. (parent1/parent2)) */
  path?: string;
  /** The category priority. */
  priority: number;
  properties?: Array<IPropertyDTO>;
  /** Request related SEO info */
  seoInfo?: ISeoInfoDTO;
  /** Request related slug for category */
  slug?: string;
}
