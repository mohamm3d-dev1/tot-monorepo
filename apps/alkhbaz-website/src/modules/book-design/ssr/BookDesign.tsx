import { BookDesignBreadcrumb, BookDesignFormWrapper } from '../csr';
import { loadDataJson } from '@/libs/dataHandler';

export const BookDesign = async () => {
  const [bannerData, BookDesignData] = await loadDataJson<any>(['home.json', 'book-design.json']);
  return (
    <>
      <BookDesignBreadcrumb />
      <BookDesignFormWrapper bannerData={bannerData} BookDesignData={BookDesignData} />
    </>
  );
};
