import { Badge } from '@tot/ui';

export const CareerDetailsBadge = ({ value }: { value: string }) => {
  return <Badge className='bg-primary/11 w-fit rounded-[40px] py-1 px-2'>{value}</Badge>;
};
