import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchReturnsFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      orderId?: string;
      /**
       *
       *
       * @type {string}
       * @memberof SearchReturnsFilterInputs
       */
      objectType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchReturnsFilterInputs
       */
      objectTypes?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchReturnsFilterInputs
       */
      objectIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchReturnsFilterInputs
       */
      keyword?: string;
      /**
       *
       * @type {string}
       * @memberof SearchReturnsFilterInputs
       */
      searchPhrase?: string;
    }
>;
