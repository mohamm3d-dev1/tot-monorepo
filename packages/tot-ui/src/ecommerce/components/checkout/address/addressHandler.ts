import { Actions, GDTO } from "@tot/core";

export const addOrEditAddress = async ({
  memberId,
  addressData,
}: {
  memberId: string;
  addressData: GDTO.IMemberAddressDTO;
}) => {
  const updateMyAddressesStatus = addressData.key
    ? await Actions.graph.account.updateMyAddress({
        memberId: memberId!,
        address: { ...addressData, key: addressData.key },
      })
    : await Actions.graph.account.addMyAddress({
        memberId,
        address: addressData,
      });
  if (!!updateMyAddressesStatus?.data?.data) {
    return { data: true };
  } else
    return {
      error:
        updateMyAddressesStatus?.data?.error ??
        updateMyAddressesStatus?.serverError ??
        updateMyAddressesStatus?.validationErrors,
    };
};

export const addOrEditShipmentToCart = async ({
  cart,
  addressData,
}: {
  cart: GDTO.ICartDTO;
  addressData: GDTO.IMemberAddressDTO;
}) => {
  const ship = cart?.shipments;
  if (ship && ship.length > 1) {
    const { data: newCart } =
      (await Actions.graph.cart.clearDefaultCartShipments()) ?? {};
  }
  const shipment = {
    id: cart?.shipments?.at(0)?.id,
    shipmentMethodCode: cart?.availableShippingMethods?.at(0)?.code!,
    shipmentMethodOption: cart?.availableShippingMethods?.at(0)?.optionName!,
    fulfillmentCenterId: cart?.fulfillmentCenterId,
    deliveryAddress: addressData
      ? {
          ...addressData,
          key: cart?.shipments?.at(0)?.deliveryAddress?.id,
          id: cart?.shipments?.at(0)?.deliveryAddress?.id,
        }
      : undefined,
  };

  const {
    data: updatedCart,
    validationErrors,
    serverError,
  } = (await Actions.graph.cart?.addOrUpdateDefaultCartShipment({
    cartId: cart?.id!,
    type: "withShipments",
    shipment,
  })) ?? {};

  if (updatedCart?.data) {
    const shipmentDop = {
      id: updatedCart.data.shipments?.at(0)?.id,
      shipmentMethodCode: cart?.availableShippingMethods?.at(0)?.code!,
      shipmentMethodOption: cart?.availableShippingMethods?.at(0)?.optionName!,
      fulfillmentCenterId: cart?.fulfillmentCenterId,
      deliveryAddress: addressData
        ? {
            ...addressData,
            key: updatedCart.data.shipments?.at(0)?.deliveryAddress?.id,
            id: updatedCart.data.shipments?.at(0)?.deliveryAddress?.id,
          }
        : undefined,
    };
    const {
      data: updatedCartDop,
      validationErrors,
      serverError,
    } = (await Actions.graph.cart?.addOrUpdateDefaultCartShipment({
      cartId: cart?.id!,
      type: "short",
      shipment: shipmentDop,
    })) ?? {};

    if (!updatedCartDop?.data)
      return {
        error: updatedCartDop?.error ?? serverError ?? validationErrors,
      };
    else return { data: updatedCartDop?.data };
  } else
    return {
      error: updatedCart?.error ?? validationErrors ?? serverError,
    };
};
export const deleteAddress = async ({
  memberId,
  address,
}: {
  memberId: string;
  address: GDTO.IMemberAddressDTO;
}) => {
  const {
    data: deleteAddressStatus,
    serverError,
    validationErrors,
  } = (await Actions.graph.account.deleteMyAddress({
    memberId,
    address: { ...address, key: address.id! },
  })) ?? {};

  if (deleteAddressStatus?.data) {
    return { data: deleteAddressStatus?.data };
  } else {
    return {
      error: deleteAddressStatus?.error ?? serverError ?? validationErrors,
    };
  }
};
