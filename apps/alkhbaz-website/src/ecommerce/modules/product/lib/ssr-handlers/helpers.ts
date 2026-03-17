import { GDTO } from '@tot/core';

export const concreteFacet = (params: { catalogId: string; filter: string }) => {
  const { catalogId, filter } = params;
  return [
    {
      facet: {
        name: '__outline_named',
        label: 'Categories',
        facetType: 'TERMS',
        terms: filter?.split(',').map(
          (term: string) =>
            ({
              term: `${catalogId}/${term}`,
              isSelected: true,
              label: term.split('___').at(-1),
            }) as GDTO.IFacetTermTypeDTO,
        ),
      } as GDTO.ITermFacetDTO,
    },
  ];
};
