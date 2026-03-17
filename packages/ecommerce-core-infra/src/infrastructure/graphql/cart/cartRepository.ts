import { IRepositories, Models, Entities } from '../../../g-domain';
import {
  CREATE_ORDER_FROM_CART,
  REMOVE_CART,
  UPDATE_CART_DYNAMIC_PROPERTIES,
  addBulkItemsCartDocument,
  addCartItemDocument,
  addOrUpdateCartComment,
  addOrUpdateCartPaymentDocument,
  addOrUpdateCartShipmentDocument,
  changeCartItemQuantityDocument,
  clearCartDocument,
  clearPaymentsDocument,
  clearShipmentsDocument,
  getOrCreateCartDocument,
  mergeCartDocument,
  refreshCartDocument,
  removeCartItemDocument,
  removeCartItemsDocument,
} from './documents';

export class CartRepository extends IRepositories.IEntityBaseRepository implements IRepositories.ICartRepository {
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }
  updateCartDynamicProperties = (
    dynamicProperties: Array<Entities.InputDynamicPropertyValueType>,
    cartId: string,
    cartName?: string,
    cartType?: string,
    fulfillmentCenterId?: string,
    userId?: string,
    type: Models.CartQueryTypes = 'short',
  ): Promise<Models.Result<Partial<Entities.CartType>>> => {
    // console.log('updateCartDynamicProperties Repo ---------->', {
    //   dynamicProperties,
    //   storeId: this.storeId,
    //   userId: userId ?? this.userId,
    //   cultureName: this.cultureName,
    //   currencyCode: this.currencyCode,
    //   cartId,
    //   cartName,
    //   cartType,
    // });
    return this._context
      .post<
        Required<Pick<Entities.Mutations, 'updateCartDynamicProperties'>>,
        Entities.InputUpdateCartDynamicPropertiesType
      >({
        mutation: UPDATE_CART_DYNAMIC_PROPERTIES,
        variables: {
          command: {
            dynamicProperties,
            storeId: this.storeId,
            userId: userId ?? this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            cartId,
            cartName,
            cartType,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.updateCartDynamicProperties',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Partial<Entities.CartType>>;
        } else {
          return { data: result.data?.updateCartDynamicProperties } as Models.Result<Partial<Entities.CartType>>;
        }
      });
  };

  getOrCreateCart = (
    type: Models.CartQueryTypes,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = getOrCreateCartDocument(type);
    // console.log('getOrCreateCart Repo ---------->', {
    //   storeId: this.storeId,
    //   userId: this.userId,
    //   cultureName: this.cultureName,
    //   currencyCode: this.currencyCode,
    //   cartName,
    //   cartType,
    //   type,
    //   fulfillmentCenterId,
    // });
    return this._context
      .get<Required<Pick<Entities.Query, 'cart'>>, Entities.QueryCartArgs>({
        query: queryDocument,
        variables: {
          storeId: this.storeId,
          userId: userId ?? this.userId,
          cultureName: this.cultureName,
          currencyCode: this.currencyCode,
          cartName,
          cartType,
          fulfillmentCenterId,
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.getOrCreateCart',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.cart } as Models.Result<Entities.CartType>;
        }
      });
  };

  refreshCart = (
    type: Models.CartQueryTypes,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    cartId?: string,
    userId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = refreshCartDocument(type);
    // console.log('refreshCart rpo ----->', {
    //   storeId: this.storeId,
    //   userId: userId ?? this.userId,
    //   cultureName: this.cultureName,
    //   currencyCode: this.currencyCode,
    //   cartName,
    //   cartType,
    //   fulfillmentCenterId,
    //   cartId,
    //   type
    // });
    return this._context
      .post<Required<Pick<Entities.Mutations, 'refreshCart'>>, Entities.MutationsRefreshCartArgs>({
        mutation: queryDocument,
        variables: {
          command: {
            storeId: this.storeId,
            userId: userId ?? this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            cartId,
            cartName,
            cartType,
            fulfillmentCenterId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.refreshCart',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.refreshCart } as Models.Result<Entities.CartType>;
        }
      });
  };

  clearCart = (
    type: Models.CartQueryTypes,
    cartId: string,
    cartName?: string | undefined,
    cartType?: string | undefined,
    fulfillmentCenterId?: string,
    userId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = clearCartDocument(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'clearCart'>>, Entities.MutationsClearCartArgs>({
        mutation: queryDocument,
        variables: {
          command: {
            storeId: this.storeId,
            userId: userId ?? this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            cartId,
            cartName,
            cartType,
            fulfillmentCenterId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.clearCart',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.clearCart } as Models.Result<Entities.CartType>;
        }
      });
  };

  removeCart = (cartId: string): Promise<Models.Result<boolean>> => {
    return this._context
      .post<Required<Pick<Entities.Mutations, 'removeCart'>>, Entities.MutationsRemoveCartArgs>({
        mutation: REMOVE_CART,
        variables: {
          command: {
            userId: this.userId,
            cartId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.removeCart',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return { data: result.data?.removeCart } as Models.Result<boolean>;
        }
      });
  };

  addItemToCart = (
    type: Models.CartQueryTypes,
    productId: string,
    quantity: number,
    cartId: string,
    cartName: string,
    cartType: string,
    price?: number | undefined,
    comment?: string | undefined,
    dynamicProperties?:
      | Array<{ cultureName?: string | undefined; locale?: string | undefined; name: string; value?: any }>
      | undefined,
    fulfillmentCenterId?: string,
    userId?: string | undefined,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = addCartItemDocument(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'addItem'>>, Entities.MutationsAddItemArgs>({
        mutation: queryDocument,
        variables: {
          command: {
            storeId: this.storeId,
            userId: userId ?? this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            cartId,
            cartName,
            cartType,
            productId,
            quantity,
            price,
            comment,
            dynamicProperties,
            fulfillmentCenterId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.addItemToCart',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.addItem } as Models.Result<Entities.CartType>;
        }
      });
  };

  addBulkItemsCart = (
    type: Models.CartQueryTypes,
    cartId: string,
    cartItems: Array<Entities.InputNewBulkItemType>,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
  ): Promise<Models.Result<Entities.BulkCartType>> => {
    const queryDocument = addBulkItemsCartDocument(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'addBulkItemsCart'>>, Entities.MutationsAddBulkItemsCartArgs>({
        mutation: queryDocument,
        variables: {
          command: {
            storeId: this.storeId,
            userId: this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            cartId,
            cartName,
            cartType,
            cartItems,
            fulfillmentCenterId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.addBulkItemsCart',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.BulkCartType>;
        } else {
          return { data: result.data?.addBulkItemsCart } as Models.Result<Entities.BulkCartType>;
        }
      });
  };

  changeCartItemQuantity = (
    type: Models.CartQueryTypes,
    lineItemId: string,
    quantity: number,
    cartId: string,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = changeCartItemQuantityDocument(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'changeCartItemQuantity'>>, Entities.MutationsChangeCartItemQuantityArgs>(
        {
          mutation: queryDocument,
          variables: {
            command: {
              storeId: this.storeId,
              userId: userId ?? this.userId,
              cultureName: this.cultureName,
              currencyCode: this.currencyCode,
              cartId,
              cartName,
              cartType,
              lineItemId,
              quantity,
              fulfillmentCenterId,
            },
          },
        },
      )
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.changeCartItemQuantity',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.changeCartItemQuantity } as Models.Result<Entities.CartType>;
        }
      });
  };

  addOrUpdateCartShipment = (
    type: Models.CartQueryTypes,
    cartId: string,
    shipment: Entities.InputShipmentType,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = addOrUpdateCartShipmentDocument(type);
    // console.log('repo inputs ----->', {
    //   storeId: this.storeId,
    //   userId: userId ?? this.userId,
    //   cultureName: this.cultureName,
    //   currencyCode: this.currencyCode,
    //   cartId,
    //   cartName,
    //   cartType,
    //   shipment,
    //   fulfillmentCenterId,
    //   queryDocument,
    // });
    return this._context
      .post<
        Required<Pick<Entities.Mutations, 'addOrUpdateCartShipment'>>,
        Entities.MutationsAddOrUpdateCartShipmentArgs
      >({
        mutation: queryDocument,
        variables: {
          command: {
            storeId: this.storeId,
            userId: userId ?? this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            cartId,
            cartName,
            cartType,
            shipment,
            fulfillmentCenterId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.addOrUpdateCartShipment',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.addOrUpdateCartShipment } as Models.Result<Entities.CartType>;
        }
      });
  };

  clearShipments = (
    type: Models.CartQueryTypes,
    cartId?: string,
    cartName?: string | undefined,
    cartType?: string | undefined,
    fulfillmentCenterId?: string,
    userId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = clearShipmentsDocument(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'clearShipments'>>, Entities.MutationsClearShipmentsArgs>({
        mutation: queryDocument,
        variables: {
          command: {
            storeId: this.storeId,
            userId: userId ?? this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            cartId,
            cartName,
            cartType,
            fulfillmentCenterId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.clearShipments',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.clearShipments } as Models.Result<Entities.CartType>;
        }
      });
  };

  addOrUpdateCartPayment = (
    type: Models.CartQueryTypes,
    cartId: string,
    payment: Entities.InputPaymentType,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = addOrUpdateCartPaymentDocument(type);
    // console.log(
    //   'addOrUpdateCartPaymentDocument Repo ------>',
    //   JSON.stringify({
    //     storeId: this.storeId,
    //     userId: userId ?? this.userId,
    //     cultureName: this.cultureName,
    //     currencyCode: this.currencyCode,
    //     cartId,
    //     cartName,
    //     cartType,
    //     payment: { ...payment, currency: this.currencyCode },
    //     fulfillmentCenterId,
    //   }),
    // );
    return this._context
      .post<Required<Pick<Entities.Mutations, 'addOrUpdateCartPayment'>>, Entities.MutationsAddOrUpdateCartPaymentArgs>(
        {
          mutation: queryDocument,
          variables: {
            command: {
              storeId: this.storeId,
              userId: userId ?? this.userId,
              cultureName: this.cultureName,
              currencyCode: this.currencyCode,
              cartId,
              cartName,
              cartType,
              payment: { ...payment, currency: this.currencyCode },
              fulfillmentCenterId,
            },
          },
        },
      )
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.addOrUpdateCartPayment',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.addOrUpdateCartPayment } as Models.Result<Entities.CartType>;
        }
      });
  };

  removeCartItem = (
    type: Models.CartQueryTypes,
    lineItemId: string,
    cartId: string,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = removeCartItemDocument(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'removeCartItem'>>, Entities.MutationsRemoveCartItemArgs>({
        mutation: queryDocument,
        variables: {
          command: {
            storeId: this.storeId,
            userId: userId ?? this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            lineItemId,
            cartId,
            cartName,
            cartType,
            fulfillmentCenterId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.removeCartItem',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.removeCartItem } as Models.Result<Entities.CartType>;
        }
      });
  };

  removeCartItems = (
    type: Models.CartQueryTypes,
    cartId: string,
    lineItemIds: Array<string>,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = removeCartItemsDocument(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'removeCartItems'>>, Entities.MutationsRemoveCartItemsArgs>({
        mutation: queryDocument,
        variables: {
          command: {
            storeId: this.storeId,
            userId: this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            lineItemIds,
            cartId,
            cartName,
            cartType,
            fulfillmentCenterId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.removeCartItems',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.removeCartItems } as Models.Result<Entities.CartType>;
        }
      });
  };

  mergeCart = (
    type: Models.CartQueryTypes,
    cartId: string,
    secondCartId: string,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = mergeCartDocument(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'mergeCart'>>, Entities.MutationsMergeCartArgs>({
        mutation: queryDocument,
        variables: {
          command: {
            storeId: this.storeId,
            userId: this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            secondCartId,
            cartId,
            cartName,
            cartType,
            fulfillmentCenterId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.mergeCart',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.mergeCart } as Models.Result<Entities.CartType>;
        }
      });
  };

  createOrderFromCart = (cartId: string): Promise<Models.Result<Entities.CustomerOrderType>> => {
    return this._context
      .post<Required<Pick<Entities.Mutations, 'createOrderFromCart'>>, Entities.MutationsCreateOrderFromCartArgs>({
        mutation: CREATE_ORDER_FROM_CART,
        variables: {
          command: { cartId },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.createOrderFromCart',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CustomerOrderType>;
        } else {
          return { data: result.data?.createOrderFromCart } as Models.Result<Entities.CustomerOrderType>;
        }
      });
  };

  clearPayments = (
    cartId?: string,
    cartName?: string,
    cartType?: string,
    fulfillmentCenterId?: string,
    userId?: string,
    type: Models.CartQueryTypes = 'short',
    storeId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = clearPaymentsDocument(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'clearPayments'>>, Entities.MutationsClearPaymentsArgs>({
        mutation: queryDocument,
        variables: {
          command: {
            storeId: storeId ?? this.storeId,
            userId: userId ?? this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            cartId,
            cartName,
            cartType,
            fulfillmentCenterId,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.clearPayments',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.clearPayments } as Models.Result<Entities.CartType>;
        }
      });
  };
  addOrUpdateCartComment = (
    comment: string,
    cartId?: string,
    cartName?: string,
    cartType?: string,
    fulfillmentCenterId?: string,
    userId?: string,
    type: Models.CartQueryTypes = 'short',
    storeId?: string,
  ): Promise<Models.Result<Entities.CartType>> => {
    const queryDocument = addOrUpdateCartComment(type);
    return this._context
      .post<Required<Pick<Entities.Mutations, 'changeComment'>>, Entities.MutationsChangeCommentArgs>({
        mutation: queryDocument,
        variables: {
          command: {
            storeId: storeId ?? this.storeId,
            userId: userId ?? this.userId,
            cultureName: this.cultureName,
            currencyCode: this.currencyCode,
            cartId,
            cartName,
            cartType,
            fulfillmentCenterId,
            comment,
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'CartRepository.changeComment',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CartType>;
        } else {
          return { data: result.data?.changeComment } as Models.Result<Entities.CartType>;
        }
      });
  };
}
