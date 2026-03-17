'use client';

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@tot/ui';

interface IModal {
  header: {
    content: React.ReactNode;
    wrapperClassName?: string;
    className?: string;
  };
  content: {
    content: React.ReactNode;
    wrapperClassName?: string;
    className?: string;
  };
  footer?: {
    content: React.ReactNode;
    className?: string;
  };
  trigger?: {
    content: React.ReactNode;
    className?: string;
  };
  wrapperClassName?: string;
  metaTitle?: string;
  [key: string]: any;
}

export const Modal = ({ header, content, footer, trigger, metaTitle, ...rest }: IModal) => {
  return (
    <Dialog {...rest}>
      {trigger && <DialogTrigger className={trigger.className}>{trigger.content}</DialogTrigger>}
      <DialogContent
        className={`bg-white w-[50%] top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col max-sm:w-[95%] ${content.wrapperClassName}`}
        title={metaTitle ?? 'Modal'}
      >
        <DialogHeader
          className={`border-b border-gray-300 flex justify-between items-center p-4 ${header.wrapperClassName}`}
        >
          <DialogTitle className={header.className}>{header.content}</DialogTitle>
        </DialogHeader>
        <div
          className={`flex-1 max-h-[400px] min-h-[400px] overflow-y-auto p-4 ${content.className}`}
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          {content.content}
        </div>
        {footer && (
          <DialogFooter className='flex-row gap-4 w-full py-6 px-4 border-t border-gray-300 bg-secondary shadow-[0px_-4px_10px_0px_#261D4B26]'>
            {footer.content}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
};
