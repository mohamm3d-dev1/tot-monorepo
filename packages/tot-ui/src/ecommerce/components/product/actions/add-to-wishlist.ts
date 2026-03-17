import { usePathname, useRouter } from 'next/navigation';
import { Actions, GDTO } from '@tot/core';
import { useSession } from 'next-auth/react';
import { useAppStore } from '../../../../ecommerce';

type StatusType = 'success' | 'error' | 'loading' | undefined;

export const useWishlistLogic = () => {
  const { data: session }: { data: any } = useSession();
  const pathName = usePathname();
  const router = useRouter();
  const { setDefaultWishlistId, defaultWishlistId } = useAppStore(state => ({
    setDefaultWishlistId: state.appAccount.setDefaultWishlistId,
    defaultWishlistId: state.appAccount.defaultWishlistId,
  }));

  const handleWishlistAction = async (product: GDTO.IProductDTO) => {
    if (!session?.isAuthorized) {
      router.push(`/auth/login?redirectURL=${pathName}`);
      return { status: undefined, trace: null };
    }

    let _wishlistId = defaultWishlistId;

    // Get wishlist ID if not available
    if (!_wishlistId) {
      const {
        data: result,
        validationErrors,
        serverError,
      } = (await Actions.graph.account.requestDefaultWishlist()) ?? {};

      if (result?.data) {
        _wishlistId = result.data;
        setDefaultWishlistId(_wishlistId);
      } else {
        return {
          status: 'error' as StatusType,
          trace: validationErrors ?? serverError ?? result?.error,
        };
      }
    }

    // Perform the appropriate wishlist action
    try {
      let response;
      if (product.inWishlist) {
        response = await Actions.graph.account.removeProductFromWishlist({
          listId: _wishlistId,
          productId: product.id,
        });
      } else {
        response = await Actions.graph.account.addWishlistItem({
          listId: _wishlistId,
          productId: product.id,
        });
      }

      if (response?.data?.data) {
        return { status: 'success' as StatusType, trace: response.data.data };
      } else {
        return {
          status: 'error' as StatusType,
          trace: response?.validationErrors ?? response?.serverError ?? response?.data?.error,
        };
      }
    } catch (error) {
      return { status: 'error' as StatusType, trace: error };
    }
  };

  return {
    handleWishlistAction,
    session,
  };
};
