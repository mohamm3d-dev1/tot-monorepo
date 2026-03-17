import React from 'react';

interface IReachHtmlProps extends React.HTMLAttributes<HTMLDivElement> {
  content: string;
  className?: string;
}

export const RichHtml = (props: IReachHtmlProps) => {
  const { content, className, ...rest } = props;

  return <div className={className} dangerouslySetInnerHTML={{ __html: content }} {...rest}></div>;
};
