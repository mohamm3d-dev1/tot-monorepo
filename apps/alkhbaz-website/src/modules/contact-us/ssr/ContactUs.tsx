import { ContactUsBreadcrumb, ContactUsFormWrapper } from '../csr';
import { loadDataJson } from '@/libs/dataHandler';

export const ContactUs = async () => {
  const [bannerData, contactUs] = await loadDataJson<any>(['home.json', 'contact-us.json']);
  return (
    <>
      <ContactUsBreadcrumb />
      <ContactUsFormWrapper contactUsData={contactUs} bannerData={bannerData} />
    </>
  );
};
