import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchPromotionsCouponsFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      /**
       *
       * @type {string}
       * @memberof SearchPromotionsCouponsFilterInputs
       */
      code?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchPromotionsCouponsFilterInputs
       */
      codes?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchPromotionsCouponsFilterInputs
       */
      promotionId?: string;
      /**
       *
       * @type {string}
       * @memberof SearchPromotionsCouponsFilterInputs
       */
      objectType?: string;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchPromotionsCouponsFilterInputs
       */
      objectTypes?: Array<string>;
      /**
       *
       * @type {Array<string>}
       * @memberof SearchPromotionsCouponsFilterInputs
       */
      objectIds?: Array<string>;
      /**
       *
       * @type {string}
       * @memberof SearchPromotionsCouponsFilterInputs
       */
      keyword?: string;
      /**
       *
       * @type {string}
       * @memberof SearchPromotionsCouponsFilterInputs
       */
      searchPhrase?: string;
      /**
       *
       * @type {string}
       * @memberof SearchPromotionsCouponsFilterInputs
       */
      languageCode?: string;
    }
>;
