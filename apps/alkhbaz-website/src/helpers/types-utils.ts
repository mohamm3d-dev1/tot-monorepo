import React from 'react';

export type GetComponentProps<
  T extends keyof React.JSX.IntrinsicElements | React.JSXElementConstructor<any>,
> = React.ComponentProps<T>;
