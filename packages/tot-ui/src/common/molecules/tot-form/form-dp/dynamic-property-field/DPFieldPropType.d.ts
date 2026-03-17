import { DTO } from '@tot/core';

export type DPFieldPropType = {
  index: number;
  parentPropPath: string;
  dp: DTO.ICatalogDynamicPropertyDTO | DTO.IDynamicPropertyDTO;
};
