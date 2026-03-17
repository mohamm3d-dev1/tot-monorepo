import { HasPaginationInputs } from "./HasPaginationInputs";
import { HasResponseGroupInputs } from "./HasResponseGroupInputs";

export type SearchContentPublicationInputs = Partial<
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
       * @memberof SearchChangeLogFil\erInputs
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
      onlyActive?: boolean;
      store?: string;
      placeName?: string;
      toDate?: string;
    }
>;
