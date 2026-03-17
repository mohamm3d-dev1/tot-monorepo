import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchMembersFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      /**
       *
       * @type {string}
       * @memberof SearchMembersFilterInputs
       */
      memberType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchMembersFilterInputs
       */
      memberTypes?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchMembersFilterInputs
       */
      group?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchMembersFilterInputs
       */
      groups?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchMembersFilterInputs
       */
      memberId?: string;
      /**
       *
       * @type {boolean}
       * @memberof SearchMembersFilterInputs
       */
      deepSearch?: boolean;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchMembersFilterInputs
       */
      outerIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchMembersFilterInputs
       */
      objectType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchMembersFilterInputs
       */
      objectTypes?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchMembersFilterInputs
       */
      objectIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchMembersFilterInputs
       */
      keyword?: string;
      /**
       *
       * @type {string}
       * @memberof SearchMembersFilterInputs
       */
      searchPhrase?: string;
      /**
       *
       * @type {string}
       * @memberof SearchMembersFilterInputs
       */
      languageCode?: string;
    }
>;
