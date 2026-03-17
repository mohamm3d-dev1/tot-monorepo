import { Price } from './Price';
import { Product } from './Product';

export type ProductPrice = {
  /**
   *
   * @type {string}
   * @memberof ProductPrice
   */
  productId?: string;
  /**
   *
   * @type {Product}
   * @memberof ProductPrice
   */
  product?: Product;
  /**
   *
   * @type {Array<Price>}
   * @memberof ProductPrice
   */
  prices?: Array<Price>;
};
