import { GDTO } from '@tot/core';

export const defaultLocales = [
  { locale: 'en', label: 'English', icon: '/images/navbar/icons/en.svg' },
  { locale: 'ar', label: 'العربية', icon: '/images/navbar/icons/ar.svg' },
];
export const mapIProductDTOtoIVariantDTO = (product: GDTO.IProductDTO): GDTO.IVariationTypeDTO => {
  let result: GDTO.IVariationTypeDTO = { isInInventory: false, inventoryAvailableQuantity: 0 };
  Object.keys(product).forEach((key) => {
    // @ts-ignore
    result[key as keyof DTO.IVariationTypeDTO] = product[key];
  });
  return result;
};

export const discountBadge = (item: GDTO.IProductDTO, t: any) => {
  const discountPercentage =
    item?.price?.discountAmount?.amount && item?.price?.actual?.amount
      ? Math.floor(
          (Number(item.price.discountAmount.amount) / Number(item.price.actual.amount)) * 100,
        )
      : 0;

  return discountPercentage
    ? [
        {
          text: {
            text: `${discountPercentage}% ${t('off')}`,
            className: 'text-white text-xs bg-danger px-2 py-1 rounded',
          },
          position: 'top-left',
        },
      ]
    : [];
};

export const parseAddress = (input: any) => {
  // First, extract all components
  const result = {
    flat: null,
    floor: null,
    building: null,
    address: input,
  };

  const normalized = input.replace(/،/g, ',').replace(/\s+/g, ' ').trim();

  // Extract building
  const buildingMatch =
    normalized.match(/building\s*:\s*([^,]+)/i) ||
    normalized.match(/(?:^|\s)(\d+)\s*(?=شارع|Street|St)/i);
  if (buildingMatch) result.building = buildingMatch[1].trim();

  // Extract floor
  const floorMatch =
    normalized.match(/floor\s*:\s*([^,]+)/i) || normalized.match(/الدور\s+([^,]+)/i);
  if (floorMatch) result.floor = floorMatch[1].trim();

  const flatMatch = normalized.match(/apt\s*:\s*([^,]+)/i) || normalized.match(/شقة\s+([^,]+)/i);
  if (flatMatch) result.flat = flatMatch[1].trim();

  let cleanedAddress = normalized;

  if (result.building) {
    cleanedAddress = cleanedAddress
      .replace(new RegExp(`building\\s*:\\s*${result.building}`, 'i'), '')
      .replace(new RegExp(`^${result.building}\\s+`, 'i'), '')
      .replace(new RegExp(`\\s+${result.building}(?=\\s|,|$)`, 'i'), '');
  }

  if (result.floor) {
    cleanedAddress = cleanedAddress
      .replace(new RegExp(`floor\\s*:\\s*${result.floor}`, 'i'), '')
      .replace(new RegExp(`الدور\\s+${result.floor}`, 'i'), '');
  }

  if (result.flat) {
    cleanedAddress = cleanedAddress
      .replace(new RegExp(`apt\\s*:\\s*${result.flat}`, 'i'), '')
      .replace(new RegExp(`شقة\\s+${result.flat}`, 'i'), '');
  }

  cleanedAddress = cleanedAddress
    .replace(/,+/g, ',')
    .replace(/,\s*,/g, ',')
    .replace(/^,|,$/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*,\s*/g, ', ')
    .trim();

  result.address = cleanedAddress || normalized;

  return result;
};

export const compareAddresses = (address1: any, address2: any) => {
  if (!address1 || !address2) return false;

  const { __typename: b, id: a, ...address1WithoutMeta } = address1;
  const { __typename, id, isDefault, description, ...address2WithoutMeta } = address2;

  return JSON.stringify(address1WithoutMeta) === JSON.stringify(address2WithoutMeta);
};
