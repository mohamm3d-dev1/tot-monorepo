import { Contracts, Models, DTO } from '../../types';
import { ErrorService } from '..';

export const FFCCheckoutProcess: Models.ICheckoutProcess = {
  isValid: async (
    cart: DTO.ICartDTO,
    lang?: 'ar' | 'en',
    selectedInventory?: { id?: string; name?: string },
  ): Promise<Contracts.Result<boolean>> => {
    try {
      if (!cart.fulfillmentCenterId || !cart.shipments?.some(shipment => shipment.fulfillmentCenterId)) {
        return {
          error: {
            code: 'FFCCheckoutProcess.StructureCheckoutProcess',
            message: ErrorService.get('CHECK_FFC_PROC_ERR_NOT_HAS_FULFILLMENT_CENTER', undefined, lang),
          },
        } as Contracts.Result<boolean>;
      }
    } catch (exc) {
      return {
        error: {
          code: 'FFCCheckoutProcess.StructureCheckoutProcess',
          message: ErrorService.get('CHECK_FFC_PROC_ERR_DEFAULT', undefined, lang),
          exception: exc,
        },
      } as Contracts.Result<boolean>;
    }
    return { data: true } as Contracts.Result<boolean>;
  },
};
