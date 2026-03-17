interface HeaderProps {
  title: string;
  className?: string;
  wrapperClassName?: string;
}

export const Title = ({ title, className, wrapperClassName }: HeaderProps) => {
  return (
    <div className={`flex gap-0.5 lg:gap-3 items-center justify-center ${wrapperClassName}`}>
      <span className='h-0.5 w-4 lg:w-10 lg:h-1.5 bg-[#5C5090] rounded-xs lg:rounded-lg' />
      <p className={`text-lg lg:text-[32px] text-[#05001A] ${className}`}>{title}</p>
      <span className='h-0.5 w-4 lg:w-10 lg:h-1.5 bg-[#5C5090] rounded-xs lg:rounded-lg' />
    </div>
  );
};
