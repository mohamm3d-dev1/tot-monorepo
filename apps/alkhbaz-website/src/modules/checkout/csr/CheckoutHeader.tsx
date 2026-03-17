import { Link } from '@/i18n/navigation';
import { Image } from '@tot/ui';
import { CheckoutStepper } from './stepper/CheckoutStepper';

export const CheckoutHeader = ({ page, t }: { page?: string; t: any }) => {
  const getPrevPage = () => {
    switch (page) {
      case 'payment':
        return 'address';
      case 'preview':
        return 'payment';
    }
  };

  const getPageIndex = () => {
    switch (page) {
      case 'address':
        return 1;
      case 'payment':
        return 2;
      case 'preview':
        return 3;
      default:
        return 1;
    }
  };

  return (
    <div className='my-4'>
      <div className='flex justify-between items-center'>
        <h1 className='font-bold text-primary text-[32px]'>{t('checkout')}</h1>
        <div className='flex md:hidden'>
          {getPageIndex() > 1 ? (
            <Link
              href={`/checkout/${getPrevPage()}`}
              className='px-3 py-2 border border-primary/40 text-[16px] text-nowrap w-full rounded-lg bg-transparent text-primary flex items-center gap-2 font-bold'
            >
              {t('previous')}
              <Image
                src='/images/checkout/checkout-back.svg'
                alt='back'
                className='ltr:rotate-180 size-5'
              />
            </Link>
          ) : (
            <Link
              href={`/cart`}
              className='px-3 py-2 border border-primary/40 text-nowrap w-full text-[16px] rounded-lg bg-transparent text-primary flex items-center gap-2 font-bold'
              prefetch={true}
            >
              {t('backToCart')}
              <Image
                src='/images/checkout/checkout-back.svg'
                alt='back'
                className='ltr:rotate-180 size-5'
              />
            </Link>
          )}
        </div>
      </div>
      <div className='flex justify-between items-center mt-3'>
        <CheckoutStepper currentStep={getPageIndex() || 1} />
        <div className='hidden md:flex'>
          {getPageIndex() > 1 ? (
            <Link
              href={`/checkout/${getPrevPage()}`}
              className='px-3 py-2 border border-primary/40 text-[16px] text-nowrap w-full rounded-lg bg-transparent text-primary flex items-center gap-2 font-bold'
            >
              {t('previous')}
              <Image
                src='/images/checkout/checkout-back.svg'
                alt='back'
                className='ltr:rotate-180 size-5'
              />
            </Link>
          ) : (
            <Link
              href={`/cart`}
              className='px-3 py-2 border border-primary/40 text-nowrap w-full text-[16px] rounded-lg bg-transparent text-primary flex items-center gap-2 font-bold'
              prefetch={true}
            >
              {t('backToCart')}
              <Image
                src='/images/checkout/checkout-back.svg'
                alt='back'
                className='ltr:rotate-180 size-5'
              />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
