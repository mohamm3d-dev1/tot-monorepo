import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchMemberFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      /**
       *
       * @type {string}
       * @memberof SearchMemberFilterInputs
       */
      memberType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchMemberFilterInputs
       */
      memberTypes?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchMemberFilterInputs
       */
      group?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchMemberFilterInputs
       */
      groups?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchMemberFilterInputs
       */
      memberId?: string;
      /**
       *
       * @type {boolean}
       * @memberof SearchMemberFilterInputs
       */
      deepSearch?: boolean;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchMemberFilterInputs
       */
      outerIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchMemberFilterInputs
       */
      objectType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchMemberFilterInputs
       */
      objectTypes?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchMemberFilterInputs
       */
      objectIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchMemberFilterInputs
       */
      keyword?: string;
      /**
       *
       * @type {string}
       * @memberof SearchMemberFilterInputs
       */
      searchPhrase?: string;
      /**
       *
       * @type {string}
       * @memberof SearchMemberFilterInputs
       */
      languageCode?: string;
    }
>;
