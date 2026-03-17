import { GContracts, GModels, GDTO } from '../../../../graph';
import { env } from '../../../env.js';
import zones from '../../../data/egypt.json';

const inventoryShortData = [
  {
    id: '140301000000',
    areas: [
      { name: 'اكتوبر', description: 'أكتوبر6 ', shortDescription: 'الجيزة' },
      {
        name: 'الهرم',
        description: 'الهرم',
        shortDescription: 'الجيزة',
      },
    ],
  },
  {
    areas: [
      {
        name: 'التجمع',
        description: 'التجمع الخامس',
        shortDescription: 'التجمع الخامس',
      },
    ],
    id: '140302000000',
  },
  {
    areas: [
      {
        name: 'العجوزة',
        description: 'العجوزة',
        shortDescription: 'الجيزة',
      },
    ],
    id: '140202000000',
  },
  {
    id: '140101000000',
    areas: [
      {
        name: 'المعادي',
        description: 'المعادي',
        shortDescription: 'القاهرة',
      },
    ],
  },
  {
    areas: [{ name: 'مدينه نصر', description: 'مدينة نصر ', shortDescription: 'القاهرة' }],
    id: '140201000000',
  },
  {
    areas: [{ name: 'مصر الجديدة', description: 'مصر الجديدة', shortDescription: 'القاهرة' }],
    id: '140203000000',
  },
  {
    areas: [{ name: 'معرض المصنع', description: '', shortDescription: null }],
    id: '131001000000',
  },
];

const errorMessages = {
  CHECK_INV_ADDRESS_PROC_ERR_DEF: {
    en: 'Before proceeding, please make sure to enter a delivery address within the same region as the selected inventory.',
    ar: 'عذرًا! يرجى التأكد من إدخال عنوان التسليم ضمن نفس المنطقة المحددة للمخزون.',
  },
  CHECK_INV_ADDRESS_PROC_ERR_ADDRESS_REQUIRED: {
    ar: 'عذرًا! يرجى التأكد من إدخال عنوان التسليم قبل المتابعة.',
    en: 'Before proceeding, please make sure to enter the delivery address.',
  },
};

export const InventoryRegionCheckoutProcess: GModels.ICheckoutProcess = {
  isValid: async (
    cart: GDTO.ICartDTO,
    lang?: 'ar' | 'en',
    selectedInventory?: { id?: string; name?: string },
  ): Promise<GContracts.Result<boolean>> => {
    const regions = Object(zones)[env.STORE_ID] ?? zones['tot'];
    try {
      if (!cart.shipments?.at(0)?.deliveryAddress) {
        return {
          error: {
            code: 'CheckoutService.InventoryRegionCheckoutProcess',
            message: errorMessages.CHECK_INV_ADDRESS_PROC_ERR_ADDRESS_REQUIRED[lang ?? 'en'],
          },
        } as GContracts.Result<boolean>;
      }
      //cart.shipments?.at(0)?.deliveryAddress?.regionId
      const _selectedInventory = inventoryShortData.find(i => i.id === selectedInventory?.id)?.areas;

      const selectedRegion: Array<{
        id: string;
        ar: string;
        en: string;
        districts?: Array<{ id: string; ar: string; en: string }>;
      }> = _selectedInventory
        ? _selectedInventory.map(i => {
            return regions.find((r: any) => r.id === i.name || r.ar === i.name || r.en === i.name);
          })
        : [];

      const filteredSelectedRegion = selectedRegion.filter(Boolean);

      const cartShipment = cart.shipments?.at(0);
      const deliveryCityId = cartShipment?.deliveryAddress?.city;
      const deliveryPostalCode = cartShipment?.deliveryAddress?.postalCode;

      if (
        !filteredSelectedRegion.length ||
        !filteredSelectedRegion.some(r =>
          r.districts?.some(city => city.id === deliveryCityId || city.id === deliveryPostalCode),
        )
      ) {
        return {
          error: {
            code: 'CheckoutService.InventoryRegionCheckoutProcess',
            message: errorMessages.CHECK_INV_ADDRESS_PROC_ERR_DEF[lang ?? 'en'],
          },
        } as GContracts.Result<boolean>;
      }
    } catch (exc) {
      return {
        error: {
          code: 'CheckoutService.InventoryRegionCheckoutProcess',
          message: errorMessages.CHECK_INV_ADDRESS_PROC_ERR_DEF[lang ?? 'en'],
          exception: exc,
        },
      } as GContracts.Result<boolean>;
    }
    return { data: true } as GContracts.Result<boolean>;
  },
};
