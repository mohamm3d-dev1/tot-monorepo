import React from 'react';

export const ActionCard = (props: {
  className?: string;
  title?: string;
  subTitle?: string;
  children?: React.ReactNode;
}) => {
  const { className, title, subTitle, children } = props;

  return (
    <div
      className={`flex flex-col items-center text-center capitalize p-6 border border-light-200 rounded-lg gap-[7px] ${className}`}
    >
      {title && <h6 className="text-md font-semibold">{title}</h6>}
      {subTitle && <span className="text-xs">{subTitle}</span>}
      <div className="flex items-end h-full w-full">{children}</div>
    </div>
  );
};
