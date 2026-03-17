import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchListEntryFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      code?: string;
      vendorId?: string;
      vendorIds?: Array<string>;
      productType?: string;
      productTypes?: Array<string>;
      excludeProductTypes?: Array<string>;
      excludeProductType?: string;
      withHidden?: boolean;
      hideDirectLinkedCategories?: boolean;
      mainProductId?: string;
      searchInChildren?: boolean;
      searchInVariations?: boolean;
      onlyBuyable?: boolean;
      onlyWithTrackingInventory?: boolean;
      catalogId?: string;
      catalogIds?: Array<string>;
      searchPhrase?: string;
      keyword?: string;
      objectType?: string;
      objectTypes?: Array<string>;
      objectIds?: Array<string>;
      languageCode?: string;
      categoryId?: string;
      categoryIds?: Array<string>;
    }
>;
