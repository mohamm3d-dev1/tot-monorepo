import { HasPaginationInputs } from './HasPaginationInputs';
import { HasResponseGroupInputs } from './HasResponseGroupInputs';

export type SearchCartFilterInputs = Partial<
  HasPaginationInputs &
    HasResponseGroupInputs & {
      name?: string;

      customerId?: string;

      storeId?: string;

      currency?: string;

      status?: string;

      type?: string;

      customerIds?: Array<string>;

      organizationId?: string;

      createdStartDate?: Date;

      createdEndDate?: Date;

      modifiedStartDate?: Date;

      modifiedEndDate?: Date;

      objectType?: string;

      objectTypes?: Array<string>;

      objectIds?: Array<string>;

      keyword?: string;

      searchPhrase?: string;

      languageCode?: string;
    }
>;
