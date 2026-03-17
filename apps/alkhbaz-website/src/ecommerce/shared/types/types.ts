export type ExtractComponentProps<T> = T extends React.ComponentType<infer P> ? P : never;

export type ComponentPropsMap<
  Variants extends string | number | symbol,
  ComponentMap extends Record<Variants, Record<string, React.ComponentType<any>>>,
  BaseProps extends object = object,
> = {
  [V in Variants]: {
    [O in keyof ComponentMap[V]]: BaseProps & ExtractComponentProps<ComponentMap[V][O]>;
  };
};

export type FactoryConfiguration<
  Variants extends string | number | symbol,
  ComponentMap extends Record<Variants, Record<string, React.ComponentType<any>>>,
  BaseProps extends object = object,
> = {
  [V in Variants]: {
    option: V;
    variant: {
      [O in keyof ComponentMap[V]]: {
        option: O;
        props: ComponentPropsMap<Variants, ComponentMap, BaseProps>[V][O];
      };
    }[keyof ComponentMap[V]];
  };
}[Variants];

// Generic helper type to remove shared base props
export type WithoutBaseProps<T, Base> = Omit<T, keyof Base>;

//  Generic reusable manager props type
export interface BaseManagerProps<
  ComponentMap extends Record<string, Record<string, React.ComponentType<any>>>,
  BaseProps extends object = object,
> {
  template: {
    [K in keyof ComponentMap]: {
      option: K;
      variant: {
        [V in keyof ComponentMap[K]]: {
          option: V;
          props: WithoutBaseProps<ExtractComponentProps<ComponentMap[K][V]>, BaseProps>;
        };
      }[keyof ComponentMap[K]];
    };
  }[keyof ComponentMap];
  locale?: string | undefined;
}

export type SafeActionCallbacks<S = unknown, ERR = unknown> = {
  onInit?: () => void;
  onExecute?: () => void;
  onSuccess?: (data: S) => void;
  onServerError?: (error: ERR) => void;
  onValidationError?: (error: ERR) => void;
  onSettled?: () => void;
};

export type SafeActionCallbackRegistry<S = unknown, ERR = unknown> = Record<
  string,
  SafeActionCallbacks<S, ERR>
>;
