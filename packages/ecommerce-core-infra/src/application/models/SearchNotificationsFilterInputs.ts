import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchNotificationsFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      /**
       *
       * @type {string}
       * @memberof SearchNotificationsFilterInputs
       */
      notificationType?: string;
      /**
       *
       * @type {string}
       * @memberof SearchNotificationsFilterInputs
       */
      status?: string;
      /**
       *
       * @type {string}
       * @memberof SearchNotificationsFilterInputs
       */
      objectType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchNotificationsFilterInputs
       */
      objectTypes?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchNotificationsFilterInputs
       */
      objectIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchNotificationsFilterInputs
       */
      keyword?: string;
      /**
       *
       * @type {string}
       * @memberof SearchNotificationsFilterInputs
       */
      searchPhrase?: string;
      /**
       *
       * @type {string}
       * @memberof SearchNotificationsFilterInputs
       */
      languageCode?: string;
    }
>;
