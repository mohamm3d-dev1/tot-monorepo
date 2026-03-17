import { CategoryCalloutCard } from './callout';
import { CategoryList } from './list';
import { CategoriesArrowList, CategoryFooter } from './mini';

export type CategoryComponentsRegistry = {
  mini: {
    categoriesArrowList: typeof CategoriesArrowList;
    footer: typeof CategoryFooter;
  };
  callout: {
    categoryCalloutCard: typeof CategoryCalloutCard;
  };
  list: {
    categoryList: typeof CategoryList;
  };
};

export const CategoryUIRegistry: CategoryComponentsRegistry = {
  mini: {
    categoriesArrowList: CategoriesArrowList,
    footer: CategoryFooter,
  },
  callout: {
    categoryCalloutCard: CategoryCalloutCard,
  },
  list: {
    categoryList: CategoryList,
  },
};
