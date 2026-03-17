import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchNativePaymentFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      Codes?: Array<string>;

      isEnabled?: boolean;
      /**
       *
       *
       * @type {string}
       * @memberof SearchRoleFilterInputs
       */
      objectType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchRoleFilterInputs
       */
      objectTypes?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchRoleFilterInputs
       */
      objectIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchRoleFilterInputs
       */
      keyword?: string;
      /**
       *
       * @type {string}
       * @memberof SearchRoleFilterInputs
       */
      searchPhrase?: string;
    }
>;
