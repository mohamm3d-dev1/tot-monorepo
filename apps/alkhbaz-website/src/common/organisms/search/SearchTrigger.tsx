import { Image } from '@tot/ui';

export const SearchTrigger = ({ setOpen }: { setOpen: (open: boolean) => void }) => {
  return (
    <Image
      onClick={() => setOpen(true)}
      width={24}
      height={24}
      className='cursor-pointer'
      src={'/images/navbar/icons/search.svg'}
      alt={'Search'}
    />
  );
};
