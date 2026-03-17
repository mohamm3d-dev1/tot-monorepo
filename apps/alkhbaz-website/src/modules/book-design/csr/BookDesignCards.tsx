import { BookDesignCard } from './BookDesignCard';
import { BookDesignProps } from './type';

export const BookDesignCards = ({ data }: BookDesignProps) => {
  return (
    <div className='md:grid flex flex-col-reverse md:grid-cols-3 gap-4 '>
      {data.map((item, index) => (
        <BookDesignCard item={item} key={index} />
      ))}
    </div>
  );
};
