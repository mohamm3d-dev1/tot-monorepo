import { GDTO } from '@tot/core';

export const productsSuggestionCardsMapper = (products: GDTO.IProductDTO[]) => {
  return (
    products?.map((product) => ({
      image: {
        src: product?.imgSrc || '/images/no-image.webp',
        alt: product.name,
        width: 200,
        height: 200,
        className: 'object-cover rounded-lg',
      },
      wrapperClassName: 'rounded-xl border border-gray-200',

      content: {
        wrapperClassName: 'text-right',

        title: {
          title: product.name,
          className: 'text-base font-semibold',
        },

        price: {
          price:
            typeof product?.price?.discountAmount === 'string'
              ? product.price.discountAmount
              : (product?.listFormattedPrice ?? '0'),
          className: 'text-primary text-lg',
        },
      },
      itemId: product.id,
    })) ?? []
  );
};
