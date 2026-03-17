import { HasPaginationInputs } from "./HasPaginationInputs";
import { HasResponseGroupInputs } from "./HasResponseGroupInputs";

export type SearchContentItemsInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      folderId?: string;
      /**
       *
       * @type {string}
       * @memberof SearchChangeLogFilterInputs
       */
      objectType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchChangeLogFilterInputs
       */
      objectTypes?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchChangeLogFilterInputs
       */
      objectIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchChangeLogFilterInputs
       */
      keyword?: string;
      /**
       *
       * @type {string}
       * @memberof SearchChangeLogFilterInputs
       */
      searchPhrase?: string;
      /**
       *
       * @type {string}
       * @memberof SearchChangeLogFilterInputs
       */
      languageCode?: string;
    }
>;
