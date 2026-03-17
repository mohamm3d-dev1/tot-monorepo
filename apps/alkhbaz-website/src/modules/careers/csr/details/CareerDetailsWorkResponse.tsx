import { Image } from '@tot/ui';

export const CareerDetailsWorkResponse = ({ responseTime }: { responseTime: string }) => {
  return (
    <div className='flex items-center gap-2'>
      <Image
        src={'/images/careers/icons/feedback.svg'}
        alt='career feedback'
        width={18}
        height={20}
      />
      <p className='text-sm'>{responseTime}</p>
    </div>
  );
};
