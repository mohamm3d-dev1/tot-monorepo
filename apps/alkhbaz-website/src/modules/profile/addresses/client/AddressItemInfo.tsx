interface IProps {
  label: string;
  value: string | number;
}
export const AddressItemInfo = ({ label, value }: IProps) => {
  return (
    <div className='flex items-center gap-1 text-[1rem] text-gray'>
      <p>{label}</p>
      <p>{value}</p>
    </div>
  );
};
