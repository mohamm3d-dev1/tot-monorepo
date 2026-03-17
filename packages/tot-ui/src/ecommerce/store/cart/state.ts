import { GDTO } from "@tot/core";

export interface CartState {
  cart: {
    default?: GDTO.ICartDTO;
    isLoaded: boolean;
    changeDefaultCart: (action: GDTO.ICartDTO) => void;
    reload: () => void;
    /**
     * Retrieves gift information from the cart
     *
     * @param associatedProductId - Optional product ID to filter gifts by specific product
     * @returns Object containing filtered gifts and available gifts, or undefined if no cart data
     *
     * @example
     * // Get all gifts in cart
     * const allGifts = getGifts();
     *
     * @example
     * // Get gifts for a specific product
     * const productGifts = getGifts('product-123');
     */
    getGifts: (associatedProductId?: string) =>
      | {
          gifts?: Array<GDTO.IGiftItemTypeDTO>;
          availableGifts?: Array<GDTO.IGiftItemTypeDTO>;
        }
      | undefined;
  };
}

export const initialValues: CartState = {
  cart: {
    isLoaded: false,
    changeDefaultCart: (action: GDTO.ICartDTO) => {},
    reload: () => {},
    getGifts: () => undefined,
  },
};
