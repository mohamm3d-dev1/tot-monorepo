'use client';

export const AddressSplitter = ({ address, t }: { address: string | undefined; t: any }) => {
  if (address === undefined) return null;

  const line = address?.split(',');

  const building = line.find((line) => line.includes('building'))?.split(':');

  const floor = line.find((line) => line.includes('floor'))?.split(':');

  const apt = line.find((line) => line.includes('apt'))?.split(':');

  return (
    <p>
      {`${t(building ? building.at(0) : 'building')}: ${building ? building.at(1) : t('unknown')}, ${t(floor ? floor.at(0) : 'floor')}: ${floor ? floor.at(1) : t('unknown')} , ${t(apt ? apt.at(0) : 'apt')}: ${apt ? apt.at(1) : t('unknown')}`}
    </p>
  );
};
