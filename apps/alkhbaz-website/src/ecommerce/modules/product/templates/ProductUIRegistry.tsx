import { Option1 } from './card';
import { AlignedProductsCarousel } from './carousel';
import { CarouselWithThumbnailsAndVariations } from './details';
import { ProductList } from './list/ProductList';
import { SuggestionProductsCarousel } from './mini';

export type ProductComponentsRegistry = {
  carousel: {
    alignedProduct: typeof AlignedProductsCarousel;
  };
  card: {
    option1: typeof Option1;
  };
  mini: {
    suggestProducts: typeof SuggestionProductsCarousel;
  };
  details: {
    carouselWithThumbnailsAndVariations: typeof CarouselWithThumbnailsAndVariations;
  };
  list: {
    productList: typeof ProductList;
  };
};

export const ProductUIRegistry: ProductComponentsRegistry = {
  carousel: {
    alignedProduct: AlignedProductsCarousel,
  },
  card: {
    option1: Option1,
  },
  mini: {
    suggestProducts: SuggestionProductsCarousel,
  },
  details: {
    carouselWithThumbnailsAndVariations: CarouselWithThumbnailsAndVariations,
  },
  list: {
    productList: ProductList,
  },
};
