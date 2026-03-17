import z from 'zod';
import { Actions, CategorySchema, GDTO } from '@tot/core';

import {
  BaseManagerProps,
  FactoryConfiguration,
  SafeActionCallbackRegistry,
  SafeActionCallbacks,
} from '../../../../shared';
import { CategoryComponentsRegistry } from '../../templates';
export type CategorySafeActionCallbacks<R = unknown, E = unknown> = SafeActionCallbackRegistry<
  R,
  E
> & {
  getCategories: SafeActionCallbacks<GDTO.ICategoryConnectionDTO, E>;
  getChildCategories: SafeActionCallbacks<GDTO.ICategoryDTO[], E>;
};

export type TGetCategories = z.infer<typeof CategorySchema.searchCategory>;

export interface CategoryUIProps {
  getAllCategories: (
    params: TGetCategories,
    callbacks?: SafeActionCallbacks<GDTO.ICategoryConnectionDTO, unknown> | undefined,
  ) => Promise<any>;
  isLoading: boolean;
  locale: string;
}

// ----------------------------------------------
// Combine with specific component props
// ----------------------------------------------
export type CategoryComponentProps<T extends object = object> = CategoryUIProps & T;

// ----------------------------------------------
// Create type-safe configuration definition
// ----------------------------------------------
export type CategoryFactoryConfiguration = FactoryConfiguration<
  keyof CategoryComponentsRegistry,
  CategoryComponentsRegistry,
  CategoryUIProps
>;

// ----------------------------------------------
// Define the factory props (for <CategoryFactory />)
// ----------------------------------------------
export interface CategoryFactoryProps {
  config: CategoryFactoryConfiguration;
}

// ----------------------------------------------
// Define the manager props (for <CategoryManager />)
// ----------------------------------------------
export type CategoryManagerProps = BaseManagerProps<CategoryComponentsRegistry, CategoryUIProps> & {
  locale: string;
};

export type TChildCategories = Parameters<typeof Actions.graph.category.getChildCategories>[0];
export type TParamCategories = Parameters<typeof Actions.graph.category.searchCategories>[0];
