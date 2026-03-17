import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchChangeLogFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      /**
       *
       * @type {Array<'Detached' | 'Unchanged' | 'Added' | 'Deleted' | 'Modified'>}
       * @memberof SearchChangeLogFilterInputs
       */
      operationTypes?: Array<'Detached' | 'Unchanged' | 'Added' | 'Deleted' | 'Modified'>;
      /**
       *
       * @type {Date}
       * @memberof SearchChangeLogFilterInputs
       */
      startDate?: Date;
      /**
       *
       * @type {Date}
       * @memberof SearchChangeLogFilterInputs
       */
      endDate?: Date;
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
