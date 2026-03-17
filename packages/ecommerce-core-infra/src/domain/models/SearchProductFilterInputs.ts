import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

type PriceRange = {
  lower: number;
  upper: number;
  includeLower: boolean;
  includeUpper: boolean;
};
type Location = {
  latitude: number;
  longitude: number;
};
type GeoDistance = {
  fieldName: string;
  location: Location;
  distance: number;
};

export type SearchProductFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      objectType: string;
      productType: string;
      currency: string;
      pricelists: Array<string>;
      priceRange: PriceRange;
      classTypes: Array<string>;
      withHidden: boolean;
      searchInVariations: boolean;
      startDate: Date;
      startDateFrom: Date;
      endDate: Date;
      includeAggregations: Array<string>;
      excludeAggregations: Array<string>;
      geoDistanceFilter: GeoDistance;
      storeId: string;
      catalogId: string;
      catalogIds: Array<string>;
      outline: string;
      outlines: Array<string>;
      terms: Array<string>;
      userGroups: Array<string>;
      isFuzzySearch: boolean;
      rawQuery: string;
      includeFields: Array<string>;
      searchPhrase: string;
      keyword: string;
      objectTypes: Array<string>;
      objectIds: Array<string>;
      languageCode: string;
    }
>;
