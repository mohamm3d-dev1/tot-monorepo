'use client';

import { useEffect, useState } from 'react';

import { Actions, GDTO } from '@tot/core';
import { Link } from '@navigation';

export const Variations = ({
  master,
  variations,
  selectedVariantsSlugs,
}: {
  master?: GDTO.IVariationTypeDTO | undefined;
  variations?: Array<GDTO.IVariationTypeDTO> | undefined;
  selectedVariantsSlugs?: Array<string>;
}) => {
  const [variationsList, setVariationsList] = useState<Array<GDTO.IVariationTypeDTO> | undefined>(
    variations ? variations : undefined,
  );

  useEffect(() => {
    if (master?.id) {
      const loadMasterProductData = async () => {
        const {
          data: _masterProduct,
          validationErrors,
          serverError,
        } = (await Actions.graph.products.getProductById({ id: master.id! })) ?? {};
        if (
          _masterProduct?.data &&
          _masterProduct.data.variations &&
          _masterProduct.data.variations.length
        )
          setVariationsList([..._masterProduct.data.variations, _masterProduct.data]);
        else setVariationsList([]);
      };
      loadMasterProductData();
    }
  }, [master]);

  return variationsList === undefined ? (
    <></>
  ) : (
    variationsList.map((variant) => {
      const size = variant.properties?.find((property) => property.name === 'size')?.value;
      return size ? (
        <Link
          href={`/product/${variant.slug}`}
          className={`border border-primary rounded-lg ${selectedVariantsSlugs?.some((s) => s === variant.slug) ? 'bg-primary text-white' : 'text-[#525252]'} py-2 md:px-4 px-2`}
          key={variant.id}
          prefetch={true}
        >
          {size}
        </Link>
      ) : null;
    })
  );
};
