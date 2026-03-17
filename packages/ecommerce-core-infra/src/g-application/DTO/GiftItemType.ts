import { IProductDTO } from "./Product";

export interface IGiftItemTypeDTO {
  /** Product category ID */
  categoryId?: string;
  /** Artificial ID for this value object */
  id: string;
  /** Value of reward image absolute URL */
  imageUrl?: string;
  /** Line item ID in case there is a gift in the cart. If there is no gift, it stays null */
  lineItemId?: string;
  /** Measurement unit */
  measureUnit?: string;
  /** Name of the reward */
  name: string;

  product?: IProductDTO;
  /** Product ID */
  productId?: string;
  /** Promotion ID */
  promotionId: string;
  /** Number of gifts in the reward */
  quantity: number;
}
