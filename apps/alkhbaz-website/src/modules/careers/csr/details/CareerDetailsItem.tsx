interface IProps {
  label: string;
  value?: string;
}
export const CareerDetailsItem = ({ label, value }: IProps) => {
  return (
    <div className='flex flex-col gap-4'>
      <h4 className='text-lg font-normal'>{label}</h4>
      <p className='text-[1rem] leading-[1.3]'>{value}</p>
    </div>
  );
};
