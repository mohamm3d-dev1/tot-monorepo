import { cn } from '@tot/ui';

export const CartHeader = ({
  count,
  header,
  wrapperClassName,
}: {
  count: {
    number: number;
    text?: string;
    className?: string;
  };
  header: {
    text: string;
    className?: string;
  };
  wrapperClassName?: string;
}) => {
  return (
    <div
      className={cn(
        'flex items-center gap-2 pb-5 md:pb-4 md:border-b md:border-black/20 ',
        wrapperClassName,
      )}
    >
      <h1
        className={`text-primary text-lg lg:text-[32px] leading-[130%] font-bold ${header.className}`}
      >
        {header.text}
      </h1>
      <p
        className={`bg-yellow/40 text-xs md:text-base w-fit px-3 text-primary rounded-sm h-6 md:h-8 flex items-center justify-center ${count.className}`}
      >
        {count.number ?? 0} {count.text ?? ''}
      </p>
    </div>
  );
};
