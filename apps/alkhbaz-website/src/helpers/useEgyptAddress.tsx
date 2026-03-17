'use client';
import { useState, useMemo } from 'react';

interface District {
  id: string;
  ar: string;
  en: string;
}

interface Region {
  id: string;
  ar: string;
  en: string;
  districts: District[];
}

interface EgyptAddressOptions {
  regionOptions: Array<{ value: { id: string; name: string }; label: string }>;
  districtOptions: Array<{ value: string; label: string }>;
  selectedRegion: string | undefined;
  setSelectedRegion: (regionId: string) => void;
  resetSelection: () => void;
}

import egypt from '../../public/data/egypt.json';
export const useEgyptAddress = ({
  locale = 'ar',
  storeId = 'alkhbaz',
  data,
  selectedRegionDefaultValue,
  cityValueId = true,
}: {
  locale: string;
  storeId?: string;
  data?: Record<string, Region[]>;
  selectedRegionDefaultValue?: string;
  cityValueId?: boolean;
}): EgyptAddressOptions => {
  const [selectedRegion, setSelectedRegion] = useState<string | undefined>(
    selectedRegionDefaultValue ?? '',
  );

  // Get Egypt cities based on store ID
  const egyptCities = useMemo(() => {
    if (!data) return egypt?.[storeId as keyof typeof egypt] ?? egypt?.['tot'] ?? [];
    else return data?.[storeId] ?? data?.['tot'] ?? [];
  }, [data, storeId]);

  // Create region options (sorted by locale)
  const regionOptions = useMemo(() => {
    if (!egyptCities.length) return [];

    return egyptCities
      .sort((a: Region, b: Region) =>
        a[locale as keyof Region]
          ?.toString()
          .localeCompare(b[locale as keyof Region]?.toString() || ''),
      )
      .map((region: Region) => ({
        value: { id: region.id, name: region.ar },
        label: region[locale as keyof Region] as string,
      }));
  }, [egyptCities, locale]);

  // Create district options based on selected region (sorted by locale)
  const districtOptions = useMemo(() => {
    if (!selectedRegion || !egyptCities.length) return [];

    const selectedCity = egyptCities.find((city: Region) => city.id === selectedRegion);

    if (!selectedCity?.districts) return [];

    return selectedCity.districts
      .sort((a: District, b: District) =>
        a[locale as keyof District]
          ?.toString()
          .localeCompare(b[locale as keyof District]?.toString() || ''),
      )
      .map((dist: District) => ({
        value: cityValueId ? dist.id : dist.ar,
        label: dist[locale as keyof District] as string,
      }));
  }, [egyptCities, selectedRegion, locale]);

  // Reset selection
  const resetSelection = () => {
    setSelectedRegion(undefined);
  };

  return {
    regionOptions,
    districtOptions,
    selectedRegion,
    setSelectedRegion,
    resetSelection,
  };
};
