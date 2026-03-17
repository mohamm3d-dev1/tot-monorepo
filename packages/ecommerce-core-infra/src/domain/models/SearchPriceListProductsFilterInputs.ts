import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchPriceListProductsFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      productIds?: Array<string>;
      productId?: string;
      priceListId?: string;
      priceListIds?: Array<string>;
      modifiedSince?: Date;
      objectType?: string;
      objectTypes?: Array<string>;
      objectIds?: Array<string>;
      keyword?: string;
      searchPhrase?: string;
      languageCode?: string;
    }
>;
