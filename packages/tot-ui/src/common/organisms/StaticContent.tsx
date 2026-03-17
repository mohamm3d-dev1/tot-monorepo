import React from 'react';
import { cn } from '../../utils';

interface IContentProps {
  header: string;
  body: any;
  className?: string;
}
export const StaticContent = async (props: IContentProps) => {
  const { header, body, className } = props;
  return (
    <React.Fragment>
      <div className={cn('static-content mb-4', className)}>
        <div className="my-4" dangerouslySetInnerHTML={{ __html: header }}></div>
        <div dangerouslySetInnerHTML={{ __html: body }}></div>
      </div>
    </React.Fragment>
  );
};
