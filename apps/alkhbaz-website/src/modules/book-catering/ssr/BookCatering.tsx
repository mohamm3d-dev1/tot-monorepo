import { BookCateringBreadcrumb, BookCateringFormWrapper } from '../csr';
import { loadDataJson } from '@/libs/dataHandler';

export const BookCatering = async () => {
  const [bannerData, BookCateringData] = await loadDataJson<any>([
    'home.json',
    'book-catering.json',
  ]);
  return (
    <>
      <BookCateringBreadcrumb />
      <BookCateringFormWrapper bannerData={bannerData} BookCateringData={BookCateringData} />
    </>
  );
};
