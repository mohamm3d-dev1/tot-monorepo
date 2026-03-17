import { Spinner } from './options/Spinner';
export const Loader = ({ option }: { option: 'spinner' }) => {
  let loader;
  switch (option) {
    case 'spinner':
      loader = <Spinner />;
      break;
    default:
      loader = <Spinner />;
      break;
  }
  return (
    <div className="fixed top-0 w-[100vw] bg-white opacity-80 z-[10000000000000] h-[100vh] hide-loader loader">
      {loader}
    </div>
  );
};
