'use client';
import { GDTO } from '@tot/core';
import { AccountInfoHeader } from './AccountInfoHeader';
import { InfoItem, InfoList } from '@/common';
import { useTranslations } from 'next-intl';
import { GetComponentProps } from '@/helpers';
import { AccountComponentProps } from '../../../../lib';

export type IAccountInfoProps = AccountComponentProps & {
  data: GDTO.IContactDTO | undefined;
  infoList?: Partial<GetComponentProps<typeof InfoList>>;
  session: any;
  header?: Partial<GetComponentProps<typeof AccountInfoHeader>>;
  wrapperClassName?: string;
};

export const MyAccountInfoList = ({
  data,
  infoList,
  isLoading,
  locale,
  session,
  header,
  updateProfileInfo,
  wrapperClassName,
}: IAccountInfoProps) => {
  const t = useTranslations('profile');
  const accountInfoItems: InfoItem[] = [
    {
      label: {
        text: `${t('userName')}:`,
        className: 'font-medium',
      },
      value: {
        text: data?.firstName ?? 'N/A',
        className: 'text-wrap',
      },
      wrapperClassName: 'flex gap-2 flex-wrap py-2 md:py-4',
    },
    {
      label: {
        text: `${t('email')}:`,
        className: 'font-medium',
      },
      value: {
        text: data?.emails?.at(0) ?? 'N/A',
        className: 'text-wrap',
      },
      wrapperClassName: 'flex gap-2 flex-wrap py-2 md:py-4',
    },
    {
      label: {
        text: `${t('phoneNumber')}:`,
        className: 'font-medium',
      },
      value: {
        text: data?.phones?.at(0) ?? 'N/A',
        className: 'text-wrap',
      },
      wrapperClassName: 'flex gap-2 flex-wrap py-2 md:py-4',
    },
  ];

  return (
    <div className={`flex flex-col gap-3 border border-gray/25 rounded-3xl ${wrapperClassName}`}>
      <AccountInfoHeader
        changeProfileInfo={updateProfileInfo}
        session={session}
        data={data}
        {...header}
      />
      <InfoList
        items={accountInfoItems}
        containerClassName='px-5 mb-5 flex flex-col gap-4 text-[1rem] md:text-[1.25rem]'
        {...infoList}
      />
    </div>
  );
};
