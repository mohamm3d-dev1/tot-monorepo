import { searchProducts } from './searchProducts';
import { getProductDetailsBySlug } from './getProductDetails';
import { getRelatedProducts } from './getRelatedProducts';
import { getProductsByCategorySlug } from './getProductsByCategorySlug';

export const SSRHandler = {
  searchProducts,
  getProductDetailsBySlug,
  getRelatedProducts,
  getProductsByCategorySlug,
};
