import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchWarehouseFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      /**
       *
       * @type {string}
       * @memberof SearchWarehouseFilterInputs
       */
      outerId?: string;
      /**
       *
       * @type {string}
       * @memberof SearchWarehouseFilterInputs
       */
      organizationId?: string;
      /**
       *
       * @type {string}
       * @memberof SearchWarehouseFilterInputs
       */
      objectType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchWarehouseFilterInputs
       */
      objectTypes?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchWarehouseFilterInputs
       */
      objectIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchWarehouseFilterInputs
       */
      keyword?: string;
      /**
       *
       * @type {string}
       * @memberof SearchWarehouseFilterInputs
       */
      searchPhrase?: string;
      /**
       *
       * @type {string}
       * @memberof SearchWarehouseFilterInputs
       */
      languageCode?: string;
    }
>;
