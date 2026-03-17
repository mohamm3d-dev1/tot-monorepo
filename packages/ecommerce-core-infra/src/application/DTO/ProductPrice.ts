import { IPriceDTO } from './Price';
import { IProductDTO } from './Product';

export interface IProductPriceDTO {
  /**
   *
   * @type {string}
   * @memberof IProductPriceDTO
   */
  productId?: string;
  /**
   *
   * @type {IProductDTO}
   * @memberof IProductPriceDTO
   */
  product?: IProductDTO;
  /**
   *
   * @type {Array<IPriceDTO>}
   * @memberof IProductPriceDTO
   */
  prices?: Array<IPriceDTO>;
}
