import { ContactFieldComponent } from '@/common';

import { BookCateringCardProps } from './type';

export const BookCateringCard = ({ item }: BookCateringCardProps) => {
  return (
    <div className='flex flex-col gap-4 bg-light items-center justify-center text-center rounded-lg p-4'>
      <h1 className='leading-[150%] text-primary/80 text-xl font-bold'>{item.title}</h1>
      <div className='flex gap-2 items-center'>
        {item.items.map((item: any, index: number) => (
          <ContactFieldComponent
            href={item.href}
            text={{
              text: item.text.text ?? '',
              className: item.text.className ?? '',
            }}
            icon={{
              icon: item.icon.icon,
              className: item.icon.className ?? '',
            }}
            key={index}
          />
        ))}
      </div>
    </div>
  );
};
