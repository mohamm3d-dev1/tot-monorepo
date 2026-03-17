import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchRoleFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      /**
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
