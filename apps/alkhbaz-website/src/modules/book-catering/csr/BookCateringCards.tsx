import { BookCateringCard } from './BookCateringCard';
import { BookCateringProps } from './type';

export const BookCateringCards = ({ data }: BookCateringProps) => {
  return (
    <div className='md:grid flex flex-col-reverse md:grid-cols-3 gap-4 '>
      {data.map((item, index) => (
        <BookCateringCard item={item} key={index} />
      ))}
    </div>
  );
};
