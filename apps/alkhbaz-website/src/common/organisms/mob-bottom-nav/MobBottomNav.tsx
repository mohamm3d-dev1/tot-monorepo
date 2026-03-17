interface MobBottomNavProps {
  data: Array<any>;
}

export const MobBottomNav = ({ data }: MobBottomNavProps) => {
  return (
    <>
      <div className='flex fixed bottom-0 rounded-t-2xl bg-light items-center lg:hidden h-[82px] z-50 w-full'>
        <div className='container grid grid-cols-5'>
          {data?.map((item) => {
            return item;
          })}
        </div>
      </div>
    </>
  );
};
