import { List as CSRList } from '../csr';
import { getLocale } from 'next-intl/server';
import { loadDataJson } from '@/libs';

export const List = async () => {
  const locale = await getLocale();
  const [careers] = await loadDataJson<any>(['careers.json']);
  const careerData = careers[locale as keyof typeof careers]?.careers;
  const downloadBannerData = careers[locale as keyof typeof careers]?.downloadBanner;

  return <CSRList data={careerData} bannerDownloadData={downloadBannerData} />;
};
