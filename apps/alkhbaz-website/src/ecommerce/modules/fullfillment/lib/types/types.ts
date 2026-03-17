import { Actions, GDTO } from '@tot/core';
import {
  BaseManagerProps,
  FactoryConfiguration,
  SafeActionCallbackRegistry,
  SafeActionCallbacks,
} from '../../../../shared';
import { FulfillmentComponentsRegistry } from '../../templates';
export type FullFillmentCenterSafeActionCallbacks<
  R = unknown,
  E = unknown,
> = SafeActionCallbackRegistry<R, E> & {
  getFullFillmentCenter: SafeActionCallbacks<GDTO.IFulfillmentCenterConnectionDTO, E>;
};

export type TGetFulfillmentCenters = {
  skip?: number;
  take?: number;
  query?: string;
  sort?: string;
  fulfillmentCenterIds?: string[];
};

export interface FulFillmentUIProps {
  getAllFulFillmentCenters: (
    params: TGetFulfillmentCenters,
    callbacks?: SafeActionCallbacks<GDTO.IFulfillmentCenterConnectionDTO, unknown> | undefined,
  ) => Promise<any>;
  isLoading: boolean;
  locale: string;
}

// ----------------------------------------------
// Combine with specific component props
// ----------------------------------------------
export type FulFillmentComponentProps<T extends object = object> = FulFillmentUIProps & T;

// ----------------------------------------------
// Create type-safe configuration definition
// ----------------------------------------------
export type FulfillmentFactoryConfiguration = FactoryConfiguration<
  keyof FulfillmentComponentsRegistry,
  FulfillmentComponentsRegistry,
  FulFillmentUIProps
>;

// ----------------------------------------------
// Define the factory props (for <FulFillmentFactory />)
// ----------------------------------------------
export interface FulFillmentFactoryProps {
  config: FulfillmentFactoryConfiguration;
}

export type FulFillmentManagerProps = BaseManagerProps<
  FulfillmentComponentsRegistry,
  FulFillmentUIProps
> & {
  locale: string;
};

export type TGetFulfillmentCentersParams = Parameters<
  typeof Actions.graph.fulfillmentCenters.getFulfillmentCenters
>[0];
