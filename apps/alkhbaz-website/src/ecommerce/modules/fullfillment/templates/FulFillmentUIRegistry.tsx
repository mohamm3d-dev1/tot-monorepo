import { CardO1 } from './card';
import { FulFillmentLinks } from './mini';
import { FulFillmentDropdown } from './mini/variants/dropdown';

export type FulfillmentComponentsRegistry = {
  card: {
    option1: typeof CardO1;
  };
  mini: {
    dropdown: typeof FulFillmentDropdown;
    links: typeof FulFillmentLinks;
  };
};

export const FulfillmentUIRegistry: FulfillmentComponentsRegistry = {
  card: {
    option1: CardO1,
  },
  mini: {
    dropdown: FulFillmentDropdown,
    links: FulFillmentLinks,
  },
};
