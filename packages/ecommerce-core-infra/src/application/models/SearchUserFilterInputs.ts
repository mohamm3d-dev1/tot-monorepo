import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchUserFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      /**
       *
       * @type {string}
       * @memberof SearchUserFilterInputs
       */
      memberId?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchUserFilterInputs
       */
      memberIds?: Array<string>;
      /**
       *
       * @type {Date}
       * @memberof SearchUserFilterInputs
       */
      modifiedSinceDate?: Date;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchUserFilterInputs
       */
      roles?: Array<string>;
      /**
       *
       * @type {Date}
       * @memberof SearchUserFilterInputs
       */
      lasLoginDate?: Date;
      /**
       *
       * @type {boolean}
       * @memberof SearchUserFilterInputs
       */
      onlyUnlocked?: boolean;
      /**
       *
       * @type {string}
       * @memberof SearchUserFilterInputs
       */
      objectType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchUserFilterInputs
       */
      objectTypes?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchUserFilterInputs
       */
      objectIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchUserFilterInputs
       */
      keyword?: string;
      /**
       *
       * @type {string}
       * @memberof SearchUserFilterInputs
       */
      searchPhrase?: string;
      /**
       *
       * @type {string}
       * @memberof SearchUserFilterInputs
       */
      languageCode?: string;
    }
>;
