import { ContactUsCard } from './ContactUsCard';
import { ContactUsProps } from './type';

export const ContactUsCards = ({ data }: ContactUsProps) => {
  return (
    <div className='md:grid flex flex-col-reverse md:grid-cols-3 gap-4 '>
      {data.map((item, index) => (
        <ContactUsCard item={item} key={index} />
      ))}
    </div>
  );
};
