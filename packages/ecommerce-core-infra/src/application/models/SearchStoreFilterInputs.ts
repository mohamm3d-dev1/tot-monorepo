import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchStoreFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      /**
       *
       * @type {Array<string>}
       * @memberof SearchStoreFilterInputs
       * @deprecated
       */
      storeIds?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchStoreFilterInputs
       */
      storeStates?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchStoreFilterInputs
       */
      fulfillmentCenterIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchStoreFilterInputs
       */
      objectType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchStoreFilterInputs
       */
      objectTypes?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchStoreFilterInputs
       */
      objectIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchStoreFilterInputs
       */
      keyword?: string;
      /**
       *
       * @type {string}
       * @memberof SearchStoreFilterInputs
       */
      searchPhrase?: string;
      /**
       *
       * @type {string}
       * @memberof SearchStoreFilterInputs
       */
      languageCode?: string;
    }
>;
