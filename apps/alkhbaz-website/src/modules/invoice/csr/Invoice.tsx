'use client';

import moment from 'moment';
import { useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';
import { Button, Separator } from '@tot/ui';
import { Title } from '@/common';
import { parseAddress } from '@/helpers';

export const Invoice = ({ data }: { data: GDTO.IInvoiceDTO | undefined }) => {
  const t = useTranslations('invoice');

  const formattedDate = moment(data?.createdDate.toString()).format('DD/MM/YYYY');
  const deliveryAddress = data?.shipments?.at(0)?.deliveryAddress;
  const formatPrice = (price?: number) => {
    return Number(price ?? 0).toFixed(2);
  };

  const { address, building, flat, floor } = parseAddress(deliveryAddress?.formattedAddress ?? '');

  return (
    <div className='container my-12 flex flex-col gap-4 items-center'>
      <Title title={t('invoice')} />
      <div className='lg:max-w-[880px] bg-light overflow-hidden w-full p-8 rounded-xl print:rounded-none'>
        <div className='flex justify-between gap-2 font-bold text-2xl mb-10 text-primary'>
          <h6>
            {t('orderNumber')}: #{data?.number}
          </h6>
          <h6>
            {t('orderDate')}: {formattedDate}
          </h6>
        </div>
        <div className='mb-10 print:px-4'>
          <h6 className='text-primary text-lg font-extrabold mb-6 border-b border-primary/20 pb-3'>
            {t('customerDetails')}
          </h6>
          <div className='flex flex-col gap-5'>
            <div className='flex justify-between items-start'>
              <div className='flex flex-col gap-2 lg:text-[20px]'>
                <p className='text-gray'>{t('firstName')}</p>
                <p className='text-gray font-bold'>{deliveryAddress?.firstName}</p>
              </div>
              <div className='flex flex-col gap-2 lg:text-[20px] justify-start w-[50%]'>
                <p className='text-gray'>{t('lastName')}</p>
                <p className='text-gray font-bold'>{deliveryAddress?.lastName}</p>
              </div>
            </div>
            <div className='flex justify-between items-start'>
              <div className='flex flex-col gap-2 lg:text-[20px]'>
                <p className='text-gray'>{t('email')}</p>
                <p className='text-gray font-bold'>{deliveryAddress?.email}</p>
              </div>
              <div className='flex flex-col gap-2 lg:text-[20px] justify-start w-[50%]'>
                <p className='text-gray'>{t('phone')}</p>
                <p className='text-gray font-bold'>{deliveryAddress?.phone}</p>
              </div>
            </div>
          </div>
        </div>
        <div className='mb-10 print:px-4'>
          <h6 className='text-primary text-lg font-extrabold mb-6 border-b border-primary/20 pb-3'>
            {t('addressDetails')}
          </h6>
          <div className='flex flex-col gap-5'>
            <div className='flex justify-between'>
              <div className='flex flex-col gap-2 lg:text-[20px] w-[33%]'>
                <p className='text-gray'>{t('shippingDate')}</p>
                <p className='text-gray font-bold'>{formattedDate}</p>
              </div>
              <div className='flex flex-col gap-2 lg:text-[20px] items-center w-[33%]'>
                <p className='text-gray'>{t('region')}</p>
                <p className='text-gray font-bold'>{deliveryAddress?.regionName}</p>
              </div>
              <div className='flex flex-col gap-2 lg:text-[20px] items-center w-[33%]'>
                <p className='text-gray'>{t('city')}</p>
                <p className='text-gray font-bold'>{deliveryAddress?.city}</p>
              </div>
            </div>
            <div className='flex justify-between'>
              <div className='flex flex-col gap-2 lg:text-[20px] w-[33%]'>
                <p className='text-gray'>{t('building')}</p>
                <p className='text-gray font-bold'>{building}</p>
              </div>
              <div className='flex flex-col gap-2 lg:text-[20px] items-center w-[33%]'>
                <p className='text-gray'>{t('floor')}</p>
                <p className='text-gray font-bold'>{floor}</p>
              </div>
              <div className='flex flex-col gap-2 lg:text-[20px] items-center w-[33%]'>
                <p className='text-gray'>{t('flat')}</p>
                <p className='text-gray font-bold'>{flat}</p>
              </div>
            </div>
            <div>
              <div className='flex flex-col gap-2 lg:text-[20px]'>
                <p className='text-gray'>{t('address')}</p>
                <p className='text-gray font-bold'>{address}</p>
              </div>
            </div>
          </div>
        </div>
        <div className='w-full overflow-x-auto'>
          <h6 className='text-primary text-lg font-extrabold mb-6 border-b border-primary/20 pb-3'>
            {t('orderSummary')}
          </h6>
          <table className='print:text-sm w-full whitespace-nowrap'>
            <thead>
              <tr className='bg-primary/8 text-gray-600'>
                <th className='p-2.5'>{t('number')}</th>
                <th className='p-2.5'>{t('item')}</th>
                <th className='p-2.5'>{t('quantity')}</th>
                <th className='p-2.5'>{t('price')}</th>
                <th className='p-2.5'>{t('discount')}</th>
                <th className='p-2.5'>{t('total')}</th>
              </tr>
            </thead>
            <tbody>
              {data?.items.map((item, index) => (
                <tr key={index} className='text-center'>
                  <td className='p-4'>{(index + 1).toString().padStart(2, '0')}</td>
                  <td className='p-4'>{item.name}</td>
                  <td className='p-4'>{item.quantity}</td>
                  <td className='p-4'>
                    {`${formatPrice(item.placedPrice?.amount)} ${t('currency')}`}
                  </td>
                  <td className='p-4'>
                    {`${formatPrice(item.discountAmount?.amount)} ${t('currency')}`}
                  </td>
                  <td className='p-4'>
                    {`${formatPrice(item.extendedPrice?.amount)} ${t('currency')}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className='border-b border-primary/50 border-dashed pb-3' />
        <div className='border-dashed pb-3 flex lg:mx-5 justify-end gap-2 mt-10 print:mx-0 print:justify-end'>
          <div className='lg:max-w-[302px] w-full'>
            <p className='flex justify-between items-center w-full py-2 mb-1'>
              <span className=' pe-2'>{t('TOTAL_INVOICE')} </span>
              <span>{`${formatPrice(data?.subTotal?.amount)} ${t('currency')}`}</span>
            </p>
            <p className='flex justify-between items-center w-full py-2 mb-1'>
              <span className=' pe-2'>{t('TOTAL_DISCOUNT')}</span>
              <span>{`${formatPrice(data?.discountTotal?.amount)} ${t('currency')}`}</span>
            </p>
            <p className='flex justify-between items-center w-full py-2 mb-1'>
              <span className=' pe-2'>{t('DELIVERY_FEE')} </span>
              <span>
                {`${formatPrice(data?.shippingSubTotalWithTax?.amount)} ${t('currency')}`}
              </span>
            </p>
            <p className='flex justify-between items-center w-full py-2 mb-1'>
              <span className=' pe-2'>{t('TOTAL_TAX')}</span>
              <span>{`${formatPrice(data?.taxTotal?.amount)} ${t('currency')}`}</span>
            </p>
            {data?.paymentTotal?.amount && data.paymentTotal.amount > 0 && (
              <p className='flex justify-between items-center w-full py-2 mb-1'>
                <span className=' pe-2'>{t('ADMIN_FEES')}</span>
                <span>{`${formatPrice(data.paymentTotal.amount)} ${t('currency')}`}</span>
              </p>
            )}
            <Separator className='border-t w-full border-dashed border-gray-100' />
            <p className='flex justify-between items-center w-full py-2'>
              <span className=' pe-2'>{t('NET_INVOICE')}</span>
              {`${formatPrice(data?.total?.amount)} ${t('currency')}`}
            </p>
          </div>
        </div>
        <div className='flex items-center justify-end lg:mx-5 gap-2 print:mx-0'>
          <div className='lg:max-w-[302px] w-full flex justify-between text-lg font-extrabold text-primary py-3 border-t border-dashed border-primary/50'>
            <p>{t('TOTAL_PAID')}</p>
            <p>{`${formatPrice(data?.total?.amount)} ${t('currency')}`}</p>
          </div>
        </div>

        <div className='mt-3 flex items-center justify-end pb-0 gap-6 print:hidden'>
          <Button
            type='submit'
            aria-label={t('print')}
            variant='default'
            onClick={() => window.print()}
            className='bg-primary text-white rounded-lg h-[46px] items-center font-bold justify-center flex w-[150] text-[16px]'
          >
            {t('print')}
          </Button>
        </div>
      </div>
    </div>
  );
};
